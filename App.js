import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const cities = [
  { name: "Tirane", latitude: 41.3275, longitude: 19.8189 },
  { name: "Prishtine", latitude: 42.6629, longitude: 21.1655 },
  { name: "Skopje", latitude: 41.9981, longitude: 21.4254 },
  { name: "Berlin", latitude: 52.5200, longitude: 13.4050 },
  { name: "Rome", latitude: 41.9028, longitude: 12.4964 },
  { name: "Paris", latitude: 48.8566, longitude: 2.3522 },
  { name: "Lipjan", latitude: 42.5215, longitude: 21.1257 },
];

export default function App() {
  const [selectedCity, setSelectedCity] = useState(cities[5]);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  function getWeather(city) {
    setSelectedCity(city);
    setLoading(true);
    setWeatherData(null);

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setWeatherData(data.current_weather);
        setLoading(false);
      });
  }

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.container}>
        <Text style={styles.title}>Aplikacioni Moti DEMO</Text>
        <Text style={styles.subtitle}>Open-Meteo API + React Native</Text>

        <View style={styles.cityRow}>
          {cities.map((city) => (
            <Pressable
              key={city.name}
              style={[
                styles.cityButton,
                selectedCity.name === city.name && styles.activeButtonText,
              ]}
              onPress={() => getWeather(city)}
            >
              <Text
                style={[
                  styles.cityButtonText,
                  selectedCity.name === city.name && styles.activeButtonText,
                ]}
              >
                {city.name}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.mainButton} onPress={() => getWeather(selectedCity)}>
          <Text style={styles.mainButtonText}>Shfaq motin</Text>
        </Pressable>

        <View style={styles.resultBox}>
          {loading && <ActivityIndicator size="large" color="#2563eb" />}

          {!loading && !weatherData && (
            <Text style={styles.infoText}>Zgjidh nje qytet dhe shtyp butonin.</Text>
          )}

          {!loading && weatherData && (
            <View>
              <Text style={styles.cityName}>{selectedCity.name}</Text>
              <Text style={styles.temperature}>{weatherData.temperature}°C</Text>
              <Text style={styles.detail}>Era: {weatherData.winddirection} shkalle</Text>
              <Text style={styles.detail}>Koha e matjes {weatherData.time}</Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#0a192f", // deep ocean blue
  },

  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#e0f7ff",
    textAlign: "center",
    marginBottom: 5,
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 14,
    color: "#7dd3fc",
    textAlign: "center",
    marginBottom: 20,
  },

  cityRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 20,
  },

  cityButton: {
    backgroundColor: "#1e3a8a",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    margin: 5,
    borderWidth: 1,
    borderColor: "#38bdf8",
  },

  cityButtonText: {
    color: "#e0f2fe",
    fontSize: 14,
  },

  activeButtonText: {
    backgroundColor: "#38bdf8",
    color: "#0a192f",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },

  mainButton: {
    backgroundColor: "#0284c7",
    padding: 14,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 20,

    // shadow (iOS + Android)
    shadowColor: "#38bdf8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 6,
  },

  mainButtonText: {
    color: "#e0f7ff",
    fontSize: 16,
    fontWeight: "bold",
  },

  resultBox: {
    flex: 1,
    backgroundColor: "#0f172a",
    borderRadius: 25,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",

    // “wave feel” soft glow
    shadowColor: "#38bdf8",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },

  infoText: {
    color: "#7dd3fc",
    fontSize: 15,
    textAlign: "center",
  },

  cityName: {
    fontSize: 24,
    color: "#38bdf8",
    fontWeight: "bold",
    marginBottom: 10,
  },

  temperature: {
    fontSize: 48,
    color: "#e0f7ff",
    fontWeight: "bold",
    marginBottom: 10,
  },

  detail: {
    fontSize: 14,
    color: "#bae6fd",
    marginTop: 4,
  },
});