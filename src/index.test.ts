import { describe, expect, it } from "vitest";
import {
  formatarBrl,
  formatarCep,
  formatarCnpj,
  formatarCpf,
  formatarTelefone,
  validarCep,
  validarCnpj,
  validarCpf,
} from "./index";

describe("regras-br-utils", () => {
  it("valida e formata CPF", () => {
    expect(validarCpf("52998224725")).toBe(true);
    expect(validarCpf("11111111111")).toBe(false);
    expect(formatarCpf("52998224725")).toBe("529.982.247-25");
  });

  it("valida e formata CNPJ", () => {
    expect(validarCnpj("11222333000181")).toBe(true);
    expect(validarCnpj("00000000000000")).toBe(false);
    expect(formatarCnpj("11222333000181")).toBe("11.222.333/0001-81");
  });

  it("valida e formata CEP e telefone", () => {
    expect(validarCep("88015-000")).toBe(true);
    expect(formatarCep("88015000")).toBe("88015-000");
    expect(formatarTelefone("48991106817")).toBe("(48) 99110-6817");
    expect(formatarTelefone("4832221100")).toBe("(48) 3222-1100");
  });

  it("formata moeda BRL", () => {
    expect(formatarBrl(1234.5).replace(/\u00a0/g, " ")).toBe("R$ 1.234,50");
  });
});
