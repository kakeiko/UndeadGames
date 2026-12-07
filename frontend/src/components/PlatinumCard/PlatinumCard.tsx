import React from "react";
import { PlatinaItem } from "../../services/api";
import { ListRow, ProgressBar, StatusText } from "../ui";

/** Uma platina em acompanhamento, como linha de lista. */
export const PlatinumCard: React.FC<{ item: PlatinaItem }> = ({ item }) => {
  const concluida = item.concluido || (item.trofeu_final > 0 && item.trofeu_atual >= item.trofeu_final);
  const contagem = `${item.trofeu_atual} de ${item.trofeu_final} conquistas`;

  return (
    <ListRow
      title={item.jogo}
      detail={`Começou com ${item.trofeu_inicial} conquistas`}
      highlight={concluida ? "platinum" : undefined}
      middle={
        <ProgressBar
          value={item.trofeu_atual}
          max={item.trofeu_final}
          label={contagem}
          tone={concluida ? "gold" : "blood"}
        />
      }
      end={
        <>
          <strong>{item.points} pts</strong>
          <StatusText status={concluida ? "platinum" : "neutral"}>
            {concluida ? "Platinado" : "Em andamento"}
          </StatusText>
        </>
      }
    />
  );
};
