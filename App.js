import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import { supabase } from "./src/config/supabase";
import { detectFraud } from "./src/utils/e14Auditor";

export default function App() {
  const [tables, setTables] = useState([]);
  const [forms, setForms] = useState([]);
  const [frauds, setFrauds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);

    const { data: tablesData, error: tablesError } =
      await supabase
        .from("polling_tables")
        .select("*");

    const { data: formsData, error: formsError } =
      await supabase
        .from("e14_forms")
        .select("*");

    if (tablesError) {
      console.log("Error cargando mesas:", tablesError);
    }

    if (formsError) {
      console.log("Error cargando formularios:", formsError);
    }

    setTables(tablesData || []);
    setForms(formsData || []);

    setLoading(false);
  };

  const runAudit = () => {
    const results = detectFraud(forms, tables);
    setFrauds(results);
  };

  const renderTable = ({ item }) => {
    const form = forms.find(
      (f) => f.table_id === item.table_number
    );

    if (!form) return null;

    const totalVotes =
      form.candidate_a_votes +
      form.candidate_b_votes +
      form.blank_votes +
      form.null_votes;

    const fraud =
      totalVotes > item.registered_voters;

    return (
      <View style={styles.card}>
        <Text style={styles.text}>
          Mesa #{item.table_number}
        </Text>

        <Text style={styles.text}>
          Total Votos: {totalVotes}
        </Text>

        <Text style={styles.text}>
          Límite Legal: {item.registered_voters}
        </Text>

        <Text
          style={[
            styles.text,
            fraud
              ? styles.fraudText
              : styles.okText,
          ]}
        >
          {fraud
            ? "⚠ FRAUDE DETECTADO"
            : "✓ OK"}
        </Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator
          size="large"
          color="#00FF00"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        E-14 FORENSIC ENGINE
      </Text>

      <FlatList
        data={tables}
        renderItem={renderTable}
        keyExtractor={(item) =>
          item.table_number.toString()
        }
        contentContainerStyle={{
          paddingBottom: 80,
        }}
        ListFooterComponent={
          <>
            <TouchableOpacity
              style={styles.button}
              onPress={runAudit}
            >
              <Text style={styles.buttonText}>
                [ RUN FORENSIC AUDIT ]
              </Text>
            </TouchableOpacity>

            {frauds.length > 0 && (
              <View style={styles.auditContainer}>
                <Text style={styles.auditTitle}>
                  ⚠ FRAUD REPORT
                </Text>

                {frauds.map(
                  (fraud, index) => (
                    <View
                      key={index}
                      style={{
                        marginBottom: 10,
                      }}
                    >
                      <Text
                        style={
                          styles.fraudText
                        }
                      >
                        Mesa {fraud.table}
                      </Text>

                      <Text
                        style={
                          styles.fraudText
                        }
                      >
                        Reportados:{" "}
                        {fraud.totalVotes}
                      </Text>

                      <Text
                        style={
                          styles.fraudText
                        }
                      >
                        Permitidos:{" "}
                        {fraud.registered}
                      </Text>

                      <Text
                        style={
                          styles.fraudText
                        }
                      >
                        Exceso:{" "}
                        {fraud.excess} votos
                      </Text>
                    </View>
                  )
                )}
              </View>
            )}
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  title: {
    color: "#00FF00",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    fontFamily: "monospace",
  },

  card: {
    borderWidth: 1,
    borderColor: "#00FF00",
    padding: 15,
    marginBottom: 15,
  },

  text: {
    color: "#00FF00",
    fontSize: 16,
    fontFamily: "monospace",
    marginBottom: 4,
  },

  okText: {
    color: "#00FF00",
    fontFamily: "monospace",
    fontWeight: "bold",
  },

  fraudText: {
    color: "#FF0000",
    fontFamily: "monospace",
    fontWeight: "bold",
  },

  button: {
    borderWidth: 2,
    borderColor: "#00FF00",
    padding: 15,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  buttonText: {
    color: "#00FF00",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "monospace",
  },

  auditContainer: {
    borderWidth: 2,
    borderColor: "#FF0000",
    padding: 15,
    marginBottom: 40,
  },

  auditTitle: {
    color: "#FF0000",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    fontFamily: "monospace",
  },
});
