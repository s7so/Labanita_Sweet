import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handlePhoneSubmit = () => {
    if (phone.length >= 9) {
      // إضافة رقم الهاتف كمعامل عند الانتقال إلى شاشة OTP
      router.push({
        pathname: '/otp',
        params: { phoneNumber: phone }
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image with soft gradient */}
        <View style={styles.heroWrap}>
          <ImageBackground
            source={require("../../assets/login-bg.png")}
            style={styles.heroImage}
            resizeMode="cover"
          >
            <LinearGradient
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              colors={[
                "rgba(255,255,255,0.00)", // Transparent at the top to avoid a gradient artifact on iOS
                "rgba(255,255,255,0.30)", // Lighter gradient at the bottom to create a soft gradient effect
                "rgba(255,255,255,1)", // Darker gradient at the top to create a soft gradient effect
              ]}
              locations={[0.2, 0.65, 1]}
              style={styles.heroGradient}
            />
          </ImageBackground>
        </View>

        <View style={styles.content}>
          {/* Title */}
          <Text style={styles.title}>
            Discover the magic of Egyptian sweets!
          </Text>

          {/* Phone Input */}
          <View style={styles.phoneRow}>
            <View style={styles.ccBox}>
              <Image
                source={require("../../assets/uae-flag.png")}
                style={styles.flag}
              />
              <Text style={styles.ccText}>+971</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              returnKeyType="done"
              onSubmitEditing={handlePhoneSubmit}
            />
          </View>

          {/* Continue Button */}
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: "#87CEEB", marginBottom: 24 }]}
            onPress={handlePhoneSubmit}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>Or connect with social media</Text>
            <View style={styles.divider} />
          </View>

          {/* Google Button */}
          <TouchableOpacity style={[styles.button, { backgroundColor: "#4285F4" }]}>
            <AntDesign name="google" size={20} color="white" style={styles.icon} />
            <Text style={styles.buttonText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Facebook Button */}
          <TouchableOpacity style={[styles.button, { backgroundColor: "#3b5998" }]}>
            <FontAwesome name="facebook" size={20} color="white" style={styles.icon} />
            <Text style={styles.buttonText}>Continue with Facebook</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scroll: { paddingBottom: 48 },
  heroWrap: { width: "100%", height: 380 },
  heroImage: { flex: 1, width: "100%", height: "100%" },
  heroGradient: { ...StyleSheet.absoluteFillObject },
  content: { paddingHorizontal: 24, marginTop: -40 },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#555",
    lineHeight: 36,
    marginBottom: 24,
    textAlign: "left",
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingBottom: 12,
    marginBottom: 24,
  },
  ccBox: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
  },
  flag: { width: 20, height: 14, marginRight: 6, borderRadius: 2, resizeMode: "cover" },
  ccText: { fontSize: 16, color: "#111" },
  phoneInput: { flex: 1, fontSize: 16, paddingVertical: 4 },
  dividerRow: { flexDirection: "row", alignItems: "center", marginVertical: 20 },
  divider: { flex: 1, height: 1, backgroundColor: "#E5E7EB" },
  dividerText: { marginHorizontal: 10, color: "#9CA3AF", fontSize: 12 },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
    width: "100%",
    marginBottom: 16,
  },
  icon: { marginRight: 10 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
