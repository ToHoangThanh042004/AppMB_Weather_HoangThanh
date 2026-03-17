import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useState } from "react";
import { getWeather, getForecast } from "../../services/weatherApi";

export default function HomeScreen() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!city.trim()) {
      setError("Vui lòng nhập tên thành phố");
      return;
    }
    try {
      setLoading(true);
      setError("");

      const data = await getWeather(city);
      const forecastData = await getForecast(city);

      setWeather(data);
      setForecast(forecastData);
    } catch (err: any) {
      setError("Không tìm thấy thành phố hoặc lỗi API");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.appShell}>
        <View style={[styles.bgOrb, styles.orbA]} />
        <View style={[styles.bgOrb, styles.orbB]} />

        <View style={styles.weatherPanel}>
          <Text style={styles.appTitle}>Weather App</Text>
          <Text style={styles.appSubtitle}>
            Tra cứu nhanh thời tiết hiện tại và dự báo 5 mốc gần nhất
          </Text>

          <View style={styles.searchRow}>
            <TextInput
              style={styles.cityInput}
              placeholder="Nhập thành phố"
              value={city}
              onChangeText={setCity}
              placeholderTextColor="#999"
            />
            <TouchableOpacity
              style={styles.searchButton}
              onPress={handleSearch}
            >
              <Text style={styles.searchButtonText}>Tìm kiếm</Text>
            </TouchableOpacity>
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#007bff" />
            </View>
          )}

          {weather && !loading && (
            <View style={styles.currentWeather}>
              <Image
                source={{
                  uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
                }}
                style={styles.weatherIcon}
              />
              <Text style={styles.cityName}>{weather.name}</Text>
              <Text style={styles.temperature}>
                {Math.round(weather.main.temp)}°C
              </Text>
              <Text style={styles.humidity}>
                Độ ẩm: {weather.main.humidity}%
              </Text>
              <Text style={styles.description}>
                {weather.weather[0].description}
              </Text>
            </View>
          )}

          {forecast && !loading && (
            <View style={styles.forecastGrid}>
              <Text style={styles.forecastTitle}>Dự báo 5 ngày</Text>
              <FlatList
                data={forecast.list
                  .filter((item: any) => item.dt_txt.includes("12:00:00"))
                  .slice(0, 5)}
                horizontal
                keyExtractor={(item) => item.dt_txt}
                renderItem={({ item }) => (
                  <View style={styles.forecastItem}>
                    <Text style={styles.forecastDate}>
                      {new Date(item.dt_txt).toLocaleDateString("vi-VN")}
                    </Text>
                    <Image
                      source={{
                        uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`,
                      }}
                      style={styles.forecastIcon}
                    />
                    <Text style={styles.forecastTemp}>
                      {Math.round(item.main.temp)}°C
                    </Text>
                  </View>
                )}
                scrollEnabled={true}
              />
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a1929",
  },
  appShell: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  bgOrb: {
    position: "absolute",
    borderRadius: 500,
    opacity: 0.15,
  },
  orbA: {
    width: 500,
    height: 500,
    backgroundColor: "#8b7355",
    top: -150,
    left: -150,
  },
  orbB: {
    width: 400,
    height: 400,
    backgroundColor: "#0d7377",
    bottom: -100,
    right: -100,
  },
  weatherPanel: {
    backgroundColor: "rgba(15, 45, 70, 0.8)",
    borderRadius: 20,
    padding: 30,
    zIndex: 10,
    borderWidth: 1,
    borderColor: "rgba(0, 183, 204, 0.3)",
    width: "100%",
    maxWidth: 600,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
    color: "white",
    textAlign: "center",
  },
  appSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.7)",
    marginBottom: 25,
    lineHeight: 20,
    textAlign: "center",
  },
  searchRow: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },
  cityInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "rgba(0, 183, 204, 0.4)",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    color: "white",
  },
  searchButton: {
    backgroundColor: "#20c997",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  searchButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  errorText: {
    color: "#ff6b6b",
    fontSize: 14,
    marginBottom: 15,
    textAlign: "center",
  },
  loadingContainer: {
    paddingVertical: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  currentWeather: {
    alignItems: "center",
    marginTop: 30,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(0, 183, 204, 0.2)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 183, 204, 0.2)",
  },
  weatherIcon: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  cityName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },
  temperature: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#20c997",
    marginBottom: 10,
  },
  humidity: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.6)",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.5)",
    textTransform: "capitalize",
  },
  forecastGrid: {
    marginTop: 30,
  },
  forecastTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
    color: "rgba(255, 255, 255, 0.8)",
  },
  forecastItem: {
    alignItems: "center",
    marginRight: 15,
    padding: 12,
    backgroundColor: "rgba(0, 183, 204, 0.15)",
    borderRadius: 12,
    minWidth: 90,
    borderWidth: 1,
    borderColor: "rgba(0, 183, 204, 0.3)",
  },
  forecastDate: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.6)",
    marginBottom: 8,
  },
  forecastIcon: {
    width: 50,
    height: 50,
    marginBottom: 8,
  },
  forecastTemp: {
    fontSize: 14,
    fontWeight: "600",
    color: "#20c997",
  },
});