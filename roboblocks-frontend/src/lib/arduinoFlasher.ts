import { BoardType, BOARD_CONFIGS } from "./arduinoCompiler";

const STK = {
  OK: 0x10,
  FAILED: 0x11,
  UNKNOWN: 0x12,
  INSYNC: 0x14,
  NOSYNC: 0x15,
  GET_SYNC: 0x30,
  GET_SIGN_ON: 0x31,
  SET_DEVICE: 0x42,
  ENTER_PROG_MODE: 0x50,
  LEAVE_PROG_MODE: 0x51,
  LOAD_ADDRESS: 0x55,
  PROG_PAGE: 0x64,
  READ_PAGE: 0x74,
  READ_SIGN: 0x75,
  CRC_EOP: 0x20,
};

// Board ke hisaab se baud rate
const BAUD_RATES: Record<BoardType, number> = {
  uno: 115200,
  nano: 57600,
  nano_new: 115200,
};

export type ProgressCallback = (percent: number, message: string) => void;

export class ArduinoFlasher {
  private port: any | null = null;
  private reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  private writer: WritableStreamDefaultWriter<Uint8Array> | null = null;
  private board: BoardType = "uno";

  // ── Connect: User se port select karwao ──────────────────
  async connect(board: BoardType): Promise<{
    vendorId?: number;
    productId?: number;
  }> {
    if (!("serial" in navigator)) {
      throw new Error(
        "Web Serial API is browser mein supported nahi hai.\nChrome ya Edge use karo (version 89+).",
      );
    }

    this.board = board;

    this.port = await (navigator as any).serial.requestPort();

    const info = this.port.getInfo();

    console.log(info);

    await this.port.open({
      baudRate: BAUD_RATES[board],
      dataBits: 8,
      stopBits: 1,
      parity: "none",
      flowControl: "none",
    });

    this.reader = this.port.readable!.getReader();
    this.writer = this.port.writable!.getWriter();

    return {
      vendorId: info?.usbVendorId,
      productId: info?.usbProductId,
    };
  }

  // ── Flash: Complete process ───────────────────────────────
  async flash(hexString: string, onProgress?: ProgressCallback): Promise<void> {
    try {
      onProgress?.(5, "Reseting the Arduino...");
      await this.resetArduino();

      onProgress?.(15, "Connecting to bootloader...");
      await this.syncWithBootloader();

      onProgress?.(25, "Configuring device...");
      // await this.configureDevice();

      onProgress?.(30, "Entering programming mode...");
      await this.enterProgrammingMode();

      onProgress?.(35, "Parsing HEX file...");
      const firmware = this.parseHexFile(hexString);

      onProgress?.(40, "Flashing firmware...");
      await this.writeFirmware(firmware, onProgress);

      onProgress?.(95, "Exiting programming mode...");
      await this.leaveProgrammingMode();

      onProgress?.(100, "Flash complete! Arduino ready.");
    } catch (err) {
      throw err;
    } finally {
      await this.disconnect();
    }
  }

  // ── Reset: DTR toggle se Arduino reset hota hai ──────────
  private async resetArduino(): Promise<void> {
    if (!this.port) throw new Error("Port not connected");

    // DTR low → Arduino reset → bootloader start
    await this.port.setSignals({ dataTerminalReady: false });
    await this.delay(250);

    await this.port.setSignals({ dataTerminalReady: true });

    await this.delay(1500);
  }

  // ── sync with bootloader ───────────────────
  private async syncWithBootloader(): Promise<void> {
    for (let attempt = 0; attempt < 50; attempt++) {
      try {
        await this.sendCommand([STK.GET_SYNC, STK.CRC_EOP]);
        const response = await this.readBytes(2, 400);

        if (response && response[0] === STK.INSYNC && response[1] === STK.OK) {
          return;
        }
      } catch {}

      await this.delay(100);
    }

    throw new Error(
      "Failed to sync with the bootloader!\n" +
        "Please check:\n" +
        "1. Is the correct board selected?\n" +
        "2. Is the Arduino connected to the PC?\n" +
        "3. Try manually resetting the Arduino.",
    );
  }

  private async configureDevice(): Promise<void> {
    const deviceParams =
      this.board === "uno" || this.board === "nano"
        ? [
            0x86, // DeviceCode (ATmega328P)
            0x00, // Revision
            0x00, // progtype
            0x01, // parmode
            0x01, // polling
            0x01, // selftimed
            0x01, // lockbytes
            0x03, // fusebytes
            0x1f, // HVResetDelay
            0x00, // LVResetDelay
            0x04, // chiperasepulsewidth
            0x00, // chiperasepolltimeout
            0x00, // programfusepulsewidth
            0x00, // programfusepolltimeout
            0x00, // programlockpulsewidth
            0x01, // programlockpolltimeout
            0x00, // flashpollval1
            0x00, // flashpollval2
          ]
        : [];

    await this.sendCommand([STK.SET_DEVICE, ...deviceParams, STK.CRC_EOP]);
    await this.expectResponse([STK.INSYNC, STK.OK]);
  }

  // ── Enter Programming Mode ───────────────────────────────
  private async enterProgrammingMode(): Promise<void> {
    await this.sendCommand([STK.ENTER_PROG_MODE, STK.CRC_EOP]);
    await this.expectResponse([STK.INSYNC, STK.OK]);
  }

  // ── Leave Programming Mode ───────────────────────────────
  private async leaveProgrammingMode(): Promise<void> {
    await this.sendCommand([STK.LEAVE_PROG_MODE, STK.CRC_EOP]);
    await this.expectResponse([STK.INSYNC, STK.OK]);
  }

  // ── Write Firmware: Page by page flash karo ──────────────
  private async writeFirmware(
    firmware: Uint8Array,
    onProgress?: ProgressCallback,
  ): Promise<void> {
    const pageSize = BOARD_CONFIGS[this.board].pageSize;
    const totalPages = Math.ceil(firmware.length / pageSize);

    for (let page = 0; page < totalPages; page++) {
      const wordAddress = (page * pageSize) / 2;

      // Address set karo
      await this.sendCommand([
        STK.LOAD_ADDRESS,
        wordAddress & 0xff,
        (wordAddress >> 8) & 0xff,
        STK.CRC_EOP,
      ]);
      await this.expectResponse([STK.INSYNC, STK.OK]);

      // Page data prepare karo (0xFF se fill karo)
      const pageData = new Uint8Array(pageSize).fill(0xff);
      const offset = page * pageSize;
      const chunk = firmware.slice(offset, offset + pageSize);
      pageData.set(chunk);

      // Page flash karo
      await this.sendCommand([
        STK.PROG_PAGE,
        0x00,
        pageSize & 0xff,
        0x46, // 'F' = Flash memory
        ...pageData,
        STK.CRC_EOP,
      ]);
      await this.expectResponse([STK.INSYNC, STK.OK]);

      // Progress update
      const percent = 40 + Math.round(((page + 1) / totalPages) * 55);
      onProgress?.(percent, `Flashing... ${page + 1}/${totalPages} pages`);
    }
  }

  // ── Intel HEX Parser ─────────────────────────────────────
  parseHexFile(hexString: string): Uint8Array {
    const lines = hexString.trim().split("\n");
    const segments: { address: number; data: number[] }[] = [];
    let baseAddress = 0;
    let maxAddress = 0;

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith(":")) continue;

      const byteCount = parseInt(trimmed.substring(1, 3), 16);
      const address = baseAddress + parseInt(trimmed.substring(3, 7), 16);
      const recordType = parseInt(trimmed.substring(7, 9), 16);

      if (recordType === 0x00) {
        // Data record
        const data: number[] = [];
        for (let i = 0; i < byteCount; i++) {
          data.push(parseInt(trimmed.substring(9 + i * 2, 11 + i * 2), 16));
        }
        segments.push({ address, data });
        maxAddress = Math.max(maxAddress, address + byteCount);
      } else if (recordType === 0x02) {
        // Extended segment address
        baseAddress = parseInt(trimmed.substring(9, 13), 16) * 16;
      } else if (recordType === 0x01) {
        // End of file
        break;
      }
    }

    // Binary array banao
    const binary = new Uint8Array(maxAddress).fill(0xff);
    for (const seg of segments) {
      binary.set(seg.data, seg.address);
    }

    return binary;
  }

  // ── Disconnect ───────────────────────────────────────────
  async disconnect(): Promise<void> {
    try {
      this.reader?.releaseLock();
      this.writer?.releaseLock();
      await this.port?.close();
    } catch {
      // Ignore disconnect errors
    } finally {
      this.port = null;
      this.reader = null;
      this.writer = null;
    }
  }

  // ── Helpers ──────────────────────────────────────────────
  private async sendCommand(bytes: number[]): Promise<void> {
    if (!this.writer) throw new Error("Writer not ready");
    await this.writer.write(new Uint8Array(bytes));
  }

  private async readBytes(
    count: number,
    timeout = 1000,
  ): Promise<Uint8Array | null> {
    return new Promise((resolve) => {
      const result: number[] = [];
      const timer = setTimeout(() => resolve(null), timeout);

      const read = async () => {
        try {
          const { value, done } = await this.reader!.read();
          if (done) {
            clearTimeout(timer);
            resolve(null);
            return;
          }
          if (value) result.push(...value);

          if (result.length >= count) {
            clearTimeout(timer);
            resolve(new Uint8Array(result.slice(0, count)));
            return;
          }
          read();
        } catch {
          clearTimeout(timer);
          resolve(null);
        }
      };

      read();
    });
  }

  private async expectResponse(expected: number[]): Promise<void> {
    const res = await this.readBytes(expected.length, 3000);

    console.log(
      "Expected:",
      expected.map((x) => "0x" + x.toString(16)),
      "Received:",
      res ? Array.from(res).map((x) => "0x" + x.toString(16)) : null,
    );

    if (!res) {
      throw new Error(
        `Timeout waiting for ${expected.map((x) => "0x" + x.toString(16)).join(" ")}`,
      );
    }

    for (let i = 0; i < expected.length; i++) {
      if (res[i] !== expected[i]) {
        throw new Error(
          `Unexpected response. Got ${Array.from(res)
            .map((x) => "0x" + x.toString(16))
            .join(" ")}, expected ${expected
            .map((x) => "0x" + x.toString(16))
            .join(" ")}`,
        );
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
