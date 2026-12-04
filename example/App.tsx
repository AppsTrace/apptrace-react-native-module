import React, {useEffect, useState} from 'react';
import {Button, ScrollView, StyleSheet, Text} from 'react-native';
import Apptrace from 'apptrace-react-native';

export default function App() {
  const [result, setResult] = useState('等待获取安装参数或链接唤醒');

  useEffect(() => {
    Apptrace.init();
    Apptrace.registerWakeUp(data => setResult('唤醒参数\n' + JSON.stringify(data, null, 2)));
    return () => Apptrace.unRegisterWakeUp();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Apptrace React Native 测试</Text>
      <Button title="获取安装参数" onPress={() => {
        setResult('正在获取安装参数…');
        Apptrace.getInstall(data => setResult('安装参数\n' + JSON.stringify(data, null, 2)));
      }} />
      <Text selectable style={styles.result}>{result}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {padding: 24, paddingTop: 64, gap: 20},
  heading: {fontSize: 24, fontWeight: '600'},
  result: {fontSize: 16},
});
