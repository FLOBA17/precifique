# Deploy & Integração — Preço Certo

## 0. Ambientes (dev × prod)

Mesmo padrão do portal: trabalha-se na `dev`, produção só recebe via PR.

| Branch | Onde vai parar | Quando |
|---|---|---|
| `dev` | Preview do Vercel (URL automática por commit) | todo push de trabalho |
| `main` | precifique.flaviabaroni.com.br | só via PR `dev` → `main` |

- Nunca commitar direto na `main`.
- O CI (`.github/workflows/ci.yml`) roda em push na `dev` e em PR para `main`:
  valida que os assets referenciados existem, que não sobrou placeholder e que
  não há link `http://`.
- No Vercel (projeto `precifique`): Settings → Git → **Production Branch = `main`**
  e Preview Deployments habilitado para as demais branches.

---

## 1. Página do produto (precifique.flaviabaroni.com.br)

### Imagens necessárias
Copiar para `assets/img/`:
- `flavia-hero.jpg` → usar `Base/MIDIA/Flavia-1.jpg` (foto profissional, fundo neutro)

### Deploy no Vercel (repo FLOBA17/precifique)
1. Push do conteúdo desta pasta para `https://github.com/FLOBA17/precifique`
2. No Vercel: "Add New Project" → importar `FLOBA17/precifique`
3. Framework: **Other** (HTML estático, sem build)
4. Root directory: `/` (raiz do repo)
5. Deploy → Vercel gera URL automática

### Subdomínio precifique.flaviabaroni.com.br
No painel do provedor DNS da flaviabaroni.com.br:
```
Tipo: CNAME
Nome: precifique
Valor: cname.vercel-dns.com
```
No Vercel → Settings → Domains → adicionar `precifique.flaviabaroni.com.br`

---

## 2. Popup na landing page (flaviabaroni.com.br — Lovable)

### Arquivo: `ImersaoPopup.tsx`
Este componente usa apenas React + Tailwind (sem dependências extras).

### Passos no Lovable
1. Abrir o projeto da landing no Lovable
2. No chat do Lovable, escrever:

> "Adicione o componente ImersaoPopup ao projeto. Ele deve ser importado e renderizado dentro do componente raiz (App.tsx ou equivalente), logo após o início do return. O código do componente está abaixo:"

3. Colar o conteúdo completo de `ImersaoPopup.tsx`

4. Verificar que o Google Fonts Cormorant Garamond já está carregado na landing.
   Se não estiver, adicionar no `<head>` do index.html do projeto Lovable:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,400;1,600&display=swap" rel="stylesheet" />
   ```

### Comportamento do popup
- Aparece 3 segundos após o carregamento da página
- Fecha ao clicar no X ou no backdrop
- Não reaparece na mesma sessão (sessionStorage)
- Botão CTA aponta para `https://precifique.flaviabaroni.com.br`

---

## 3. Checklist pré-lançamento

- [ ] Imagem `flavia-hero.jpg` copiada para `assets/img/`
- [ ] Push para `FLOBA17/precifique`
- [ ] Deploy no Vercel confirmado
- [ ] DNS CNAME configurado para `precifique`
- [ ] Popup adicionado à landing via Lovable
- [ ] Testar popup no mobile (aparece na base da tela)
- [ ] Verificar link de pagamento: `https://pay.hub.la/RT4cVSqOyJ7MCYZx3hsG`
- [ ] Atualizar popup para 2º lote (R$ 550) quando 1º lote fechar
