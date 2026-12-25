# regras-br-utils

Utilitários leves em **TypeScript** para validações e formatações comuns em sistemas brasileiros — sem dependências externas.

## Recursos

- **CPF:** limpeza, validação de dígitos verificadores e formatação (`000.000.000-00`).
- **CNPJ:** limpeza, validação de dígitos verificadores e formatação (`00.000.000/0000-00`).
- **CEP:** formatação (`00000-000`) e validação básica.
- **Telefone:** formatação para fixo (`(00) 0000-0000`) e celular (`(00) 00000-0000`).
- **Moeda (BRL):** formatação com `Intl.NumberFormat` (`R$ 1.234,56`).

## Como usar

```ts
import {
  validarCpf,
  formatarCpf,
  validarCnpj,
  formatarCnpj,
  formatarCep,
  formatarTelefone,
  formatarBrl,
} from "./src";

validarCpf("52998224725"); // true
formatarCpf("52998224725"); // "529.982.247-25"
formatarBrl(1234.5); // "R$ 1.234,56"
```

## Testes

```bash
npm install
npm test
```

## Sobre

Projeto público de referência mantido por **Jhonatan Rykard** — [Tech Zip / Zip Gestão Dev](https://tech.zipgestao.com.br).

- Formulário rápido para projetos sob medida: [tech.zipgestao.com.br/briefing](https://tech.zipgestao.com.br/briefing)
- Instagram: [@zipgestao.dev](https://www.instagram.com/zipgestao.dev/)
