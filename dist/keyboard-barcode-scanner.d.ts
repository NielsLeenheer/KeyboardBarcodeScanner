export interface KeyboardBarcodeScannerOptions {
    debug?: boolean;
    timing?: 'auto' | number;
    guessSymbology?: boolean;
    allowedSymbologies?: string[];
}

export interface BarcodeEvent {
    value: string;
    bytes: Uint8Array[];
    aim?: string;
    symbology?: string;
    data?: Record<string, unknown>;
}

export interface ConnectedEvent {
    type: 'keyboard';
}

export interface DebugEvent {
    events: unknown[];
}

export interface KeyboardBarcodeScannerEventMap {
    barcode: BarcodeEvent;
    connected: ConnectedEvent;
    disconnected: undefined;
    debug: DebugEvent;
}

export default class KeyboardBarcodeScanner {
    constructor(options?: KeyboardBarcodeScannerOptions);

    connect(): Promise<void>;
    reconnect(): Promise<void>;
    disconnect(): Promise<void>;

    addEventListener<K extends keyof KeyboardBarcodeScannerEventMap>(
        type: K,
        listener: (event: KeyboardBarcodeScannerEventMap[K]) => void
    ): void;
}
