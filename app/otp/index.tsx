import React, { useState, useEffect } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
  Alert,
  ActivityIndicator,
  Animated,
  SafeAreaView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from "expo-linear-gradient";

const OTPScreen = () => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [resendEnabled, setResendEnabled] = useState(false);
  const router = useRouter();
  const { phoneNumber } = useLocalSearchParams<{ phoneNumber?: string }>();

  // Animation for the resend button
  const buttonScale = new Animated.Value(1);

  useEffect(() => {
    // Countdown timer
    const interval = setInterval(() => {
      if (timer > 0) {
        setTimer(timer - 1);
      } else {
        setResendEnabled(true);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (text: string, index: number) => {
    if (text.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      // Move to next input
      if (text && index < 3 && refs[index + 1]?.current) {
        refs[index + 1].current.focus();
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0 && refs[index - 1]?.current) {
      refs[index - 1].current.focus();
    }
  };

  const refs = Array(4).fill(0).map((_, i) => React.createRef());

  const handleVerifyOtp = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 4) {
      Alert.alert('Invalid OTP', 'Please enter the complete 4-digit code');
      return;
    }

    setIsLoading(true);
    try {
      // Here you would normally verify the OTP with your backend
      // For demo purposes, we'll simulate a successful verification
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Navigate to home screen after successful verification
      router.replace('/(tabs)/');
    } catch (error) {
      Alert.alert('Error', 'Failed to verify OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = () => {
    // Reset OTP fields
    setOtp(['', '', '', '']);
    refs[0].focus();

    // Reset timer
    setTimer(60);
    setResendEnabled(false);

    // Animate the button
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const formatPhoneNumber = (phone: string) => {
    if (!phone) return '';
    return `+2${phone.slice(1, 3)} ${phone.slice(3, 6)} ${phone.slice(6, 9)} ${phone.slice(9)}`;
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
            Verify Your Phone
          </Text>

          {/* Phone Number */}
          <View style={styles.phoneRow}>
            <View style={styles.ccBox}>
              <Image
                source={require("../../assets/uae-flag.png")}
                style={styles.flag}
              />
              <Text style={styles.ccText}>+971</Text>
            </View>
            <Text style={styles.phoneInput}>
              {formatPhoneNumber(phoneNumber || '01012345678')}
            </Text>
          </View>

            {/* OTP Input */}
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                style={styles.otpInput}
                value={digit}
                onChangeText={(text) => handleOtpChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="numeric"
                maxLength={1}
                ref={refs[index]}
              />
            ))}
          </View>

          {/* Info */}
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              Didn't receive the code?{' '}
              {resendEnabled ? (
                <TouchableOpacity onPress={handleResendOtp}>
                  <Text style={styles.resendText}>Resend OTP</Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.timerText}>
                  {timer}s
                </Text>
              )}
            </Text>
          </View>

          {/* Verify Button */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#87CEEB", marginBottom: 24 }]}
            onPress={handleVerifyOtp}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.buttonText}>Verify</Text>
            )}
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By continuing, you agree to our{' '}
              <Text style={styles.linkText}>Terms of Service</Text>{' '}
              and{' '}
              <Text style={styles.linkText}>Privacy Policy</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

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
  phoneInput: { flex: 1, fontSize: 16, paddingVertical: 4, color: "#333" },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  otpInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    backgroundColor: "#F9FAFB",
  },
  infoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  infoText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  resendText: {
    color: "#87CEEB",
    fontWeight: "600",
  },
  timerText: {
    color: "#999",
  },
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
  disabledButton: {
    backgroundColor: "#a0d2eb",
    opacity: 0.7,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  footer: {
    marginTop: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
  },
  linkText: {
    color: "#87CEEB",
    fontWeight: "600",
  },
});

export default OTPScreen;
