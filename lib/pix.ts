/**
 * Pix "BR Code" (EMV/Bacen) static payload builder.
 *
 * Field layout and the CRC-16/CCITT-FALSE checksum follow the official
 * Bacen manual. This implementation was diff-tested against the
 * `pix-utils` reference library (multiple amounts/txid/name cases) and
 * round-trip verified by rendering the output as a QR code and decoding
 * it back with an independent scanner (jsQR) before being ported here.
 */

export const PIX_CONFIG = {
  pixKey: "23161366000148",
  merchantName: "LANCHONETE DR COFFEE",
  merchantCity: "JARAGUA DO SUL",
};

function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function tlv(id: string, value: string): string {
  return id + String(value.length).padStart(2, "0") + value;
}

function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function buildPixPayload(amount: number, txid: string, infoAdicional?: string): string {
  const name = stripAccents(PIX_CONFIG.merchantName).toUpperCase().slice(0, 25);
  const city = stripAccents(PIX_CONFIG.merchantCity).toUpperCase().slice(0, 15);
  const tx = (txid || "***").replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***";

  let merchantAccountInfo = tlv("00", "br.gov.bcb.pix") + tlv("01", PIX_CONFIG.pixKey);
  if (infoAdicional) merchantAccountInfo += tlv("02", infoAdicional.slice(0, 50));

  const parts = [
    tlv("00", "01"),
    tlv("26", merchantAccountInfo),
    tlv("52", "0000"),
    tlv("53", "986"),
    tlv("54", amount.toFixed(2)),
    tlv("58", "BR"),
    tlv("59", name),
    tlv("60", city),
    tlv("62", tlv("05", tx)),
  ];

  const payload = parts.join("") + "6304";
  return payload + crc16(payload);
}

export function buildPickupTxid(sequence: string, name: string): string {
  return "DRC" + sequence + name.replace(/[^A-Za-z0-9]/g, "").slice(0, 10).toUpperCase();
}
