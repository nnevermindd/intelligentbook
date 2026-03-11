import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

/**
 * 登录界面组件
 * 提供用户登录功能，包含邮箱和密码输入框，以及登录和注册按钮
 * @param {any} navigation - React Navigation导航对象，用于页面跳转
 */
const LoginScreen = ({ navigation }: any) => {
  // 使用useState管理邮箱和密码的输入状态
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // 从自定义Auth钩子中获取signIn函数
  const { signIn } = useAuth();

  /**
   * 处理登录逻辑的异步函数
   * 调用signIn函数进行登录验证，成功后由App导航控制自动跳转
   * 失败则弹出错误提示
   */
  const handleLogin = async () => {
    try {
      await signIn(email, password);
      // 登录成功后会自动跳转（由App导航控制）
    } catch (error: any) {
      Alert.alert('登录失败', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>登录</Text>
      {/* 邮箱输入框 */}
      <TextInput
        style={styles.input}
        placeholder="邮箱"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none" // 禁用自动大写
        keyboardType="email-address" // 设置为邮箱键盘类型
      />
      {/* 密码输入框 */}
      <TextInput
        style={styles.input}
        placeholder="密码"
        value={password}
        onChangeText={setPassword}
        secureTextEntry // 启用密码隐藏模式
      />
      {/* 登录按钮 */}
      <Button title="登录" onPress={handleLogin} />
      {/* 注册引导链接 */}
      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>没有账号？立即注册</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  link: { marginTop: 15, color: 'blue', textAlign: 'center' },
});

export default LoginScreen;