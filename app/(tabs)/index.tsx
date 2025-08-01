import { useState } from "react";
import { Text, View, Button, StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#efefef",
    padding: 20
  },
  title: {
    fontSize: 26,
    color: "#AA2200",
    fontWeight: "bold",
  },
  text: {
    fontSize: 20,
    color: "#121212",
    textAlign: "center",
    paddingHorizontal: 10,
  },
  input: {
    width: "80%",
    borderColor: "#000",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    fontSize: 18,
  }
});

export default function Index() {
  const [valorBem, setValorBem] = useState("");
  const [parcelas, setParcelas] = useState("");
  const [juros, setJuros] = useState("");
  const [taxasAdicionais, setTaxasAdicionais] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularFinanciamento = () => {
    const C = parseFloat(valorBem);
    const t = parseInt(parcelas);
    const i = parseFloat(juros) / 100; // Convertendo de % para decimal
    const taxas = parseFloat(taxasAdicionais);

    if (isNaN(C) || isNaN(t) || isNaN(i) || isNaN(taxas) || t <= 0) {
      setResultado("Por favor, preencha todos os campos corretamente.");
      return;
    }

    const montante = C * Math.pow(1 + i, t) + taxas;
    const valorParcela = montante / t;

    setResultado(
      `Montante Total: R$ ${montante.toFixed(2)}\nValor da Parcela: R$ ${valorParcela.toFixed(2)}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simulador de Financiamento</Text>

      <TextInput
        placeholder="Valor do bem (R$)"
        style={styles.input}
        keyboardType="numeric"
        value={valorBem}
        onChangeText={setValorBem}
      />

      <TextInput
        placeholder="Número de parcelas"
        style={styles.input}
        keyboardType="numeric"
        value={parcelas}
        onChangeText={setParcelas}
      />

      <TextInput
        placeholder="Taxa de juros mensal (%)"
        style={styles.input}
        keyboardType="numeric"
        value={juros}
        onChangeText={setJuros}
      />

      <TextInput
        placeholder="Taxas adicionais (R$)"
        style={styles.input}
        keyboardType="numeric"
        value={taxasAdicionais}
        onChangeText={setTaxasAdicionais}
      />

      <Button title="Calcular" onPress={calcularFinanciamento} />

      <Text style={styles.text}>{resultado}</Text>
    </View>
  );
}
