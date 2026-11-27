import { Heading, Section, Text } from "react-email";
import React from "react";
import { EmailButton } from "../components/EmailButton.js";
import { EmailLayout } from "../components/EmailLayout.js";
import type { ReactEmailTemplateProps } from "../types.js";

const BLACK_FRIDAY_URL = "https://www.agulhada.com/bf26";

export default function BlackFriday2026Html({ data }: ReactEmailTemplateProps) {
  const name = stringValue(data.firstName) || stringValue(data.name) || "Agulheiro";
  const email = stringValue(data.email);

  return (
    <EmailLayout
      preview="Não perca mais nenhuma agulhada: garanta seu plano anual com 50% de desconto só nesta Black Friday."
      recipientEmail={email}
      unsubscribeUrl={stringValue(data.unsubscribeUrl)}
      footerReason="Você recebeu este email porque se cadastrou no Agulhada.com."
    >
      <Heading style={styles.heading}>Black Friday Agulhada.com: até 50% OFF só hoje</Heading>
      <Text style={styles.text}>Olá {name},</Text>
      <Text style={styles.text}>
        Enquanto você lê este email, o mercado já está se mexendo. A pergunta é:{" "}
        <strong>você vai ficar pulando de gráfico em gráfico ou vai deixar o robô do Agulhada.com avisar você na hora certa?</strong>
      </Text>
      <Text style={styles.text}>
        Hoje é <strong>Black Friday</strong>, e liberamos a maior condição do ano para você ter acesso completo ao{" "}
        <strong>Dashboard sem delay</strong> e aos <strong>alertas em tempo real no Telegram</strong> com até{" "}
        <strong>50% de desconto</strong>:
      </Text>

      <Section style={styles.offerBox}>
        <Text style={styles.offerTitle}>Plano Anual — 50% OFF</Text>
        <Text style={styles.offerItem}>
          <strong>VIP:</strong> R$ 1.200 (valor total do ano)
        </Text>
        <Text style={styles.offerItemLast}>
          <strong>Assinante:</strong> R$ 900 (valor total do ano)
        </Text>
      </Section>

      <Section style={styles.offerBox}>
        <Text style={styles.offerTitle}>Plano de 6 Meses — 40% OFF</Text>
        <Text style={styles.offerItem}>
          <strong>VIP:</strong> R$ 720 (valor total do semestre)
        </Text>
        <Text style={styles.offerItemLast}>
          <strong>Assinante:</strong> R$ 540 (valor total do semestre)
        </Text>
      </Section>

      <Heading as="h2" style={styles.subheading}>Por que aproveitar agora?</Heading>
      <ul style={styles.list}>
        <li style={styles.listItem}>
          <strong>Alertas direto no Telegram:</strong> receba avisos de possíveis compras e vendas sem precisar ficar preso na frente da tela.
        </li>
        <li style={styles.listItem}>
          <strong>Gráfico de 5 minutos (Plano VIP):</strong> monitore os ativos mais operados no ritmo do intraday.
        </li>
        <li style={styles.listItem}>
          <strong>Nova visualização em tabela:</strong> encontre em segundos as agulhadas que combinam com o seu operacional.
        </li>
      </ul>

      <Text style={styles.text}>
        Essa condição é especial de <strong>Black Friday</strong> e os valores acima já estão com o desconto aplicado para o período completo.
      </Text>
      <Text style={styles.text}>
        Se você estava esperando o momento certo para assinar ou voltar para o time, <strong>o momento é hoje</strong>.
      </Text>

      <Section style={styles.cta}>
        <EmailButton href={BLACK_FRIDAY_URL} backgroundColor="#ea580c">
          Quero meu desconto de Black Friday
        </EmailButton>
      </Section>

      <Text style={styles.closing}>
        Te vejo nas próximas agulhadas!
        <br />
        <strong>Equipe Agulhada.com</strong>
      </Text>
    </EmailLayout>
  );
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

const styles = {
  heading: {
    color: "#111827",
    fontSize: "26px",
    lineHeight: "34px",
    margin: "0 0 20px",
    textAlign: "center" as const
  },
  subheading: {
    color: "#111827",
    fontSize: "19px",
    lineHeight: "26px",
    margin: "22px 0 10px"
  },
  text: {
    color: "#374151",
    fontSize: "16px",
    lineHeight: "24px",
    margin: "0 0 16px"
  },
  offerBox: {
    backgroundColor: "#fff7ed",
    border: "1px solid #fed7aa",
    borderRadius: "6px",
    margin: "0 0 14px",
    padding: "14px 18px"
  },
  offerTitle: {
    color: "#c2410c",
    fontSize: "17px",
    fontWeight: 700,
    lineHeight: "24px",
    margin: "0 0 6px"
  },
  offerItem: {
    color: "#111827",
    fontSize: "15px",
    lineHeight: "22px",
    margin: "0 0 4px"
  },
  offerItemLast: {
    color: "#111827",
    fontSize: "15px",
    lineHeight: "22px",
    margin: 0
  },
  list: {
    margin: "0 0 18px",
    paddingLeft: "22px"
  },
  listItem: {
    color: "#374151",
    fontSize: "16px",
    lineHeight: "24px",
    margin: "0 0 8px"
  },
  cta: {
    textAlign: "center" as const,
    marginTop: "24px",
    marginBottom: "24px"
  },
  closing: {
    color: "#374151",
    fontSize: "16px",
    lineHeight: "24px",
    margin: "8px 0 0"
  }
};
