import { useState } from "react";

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import styles from "./styles/loginStyles";

export default function LoginScreen() {
  // Store the email and password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Control password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Navigate to the tasks screen
  const handleLogin = () => {
    router.replace("/tasks");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* Login Card */}
        <View style={styles.loginCard}>
          {/* Heading */}
          <Text style={styles.heading}>Login</Text>

          {/* Email Label */}
          <Text style={styles.label}>Email:</Text>

          {/* Email Input */}
          <TextInput
            style={styles.input}
            placeholder="Enter email"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Password Label */}
          <Text style={styles.label}>Password:</Text>

          {/* Password Input */}
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            placeholderTextColor="#888"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />

          {/* Show Password */}
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setShowPassword(!showPassword)}
          >
            <View style={styles.checkbox}>
              {showPassword && <View style={styles.checkboxChecked} />}
            </View>

            <Text style={styles.checkboxText}>Show Password</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.loginButtonText}>SIGN IN</Text>
          </TouchableOpacity>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.footerButton}>
            <Text style={styles.footerText}>Forgot Username / Password?</Text>
          </TouchableOpacity>

          {/* Sign Up */}
          <View style={styles.signupContainer}>
            <Text style={styles.footerText}>Don't have an account? </Text>

            <TouchableOpacity>
              <Text style={styles.signupText}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
