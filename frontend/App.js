import React, { useState, useEffect } from 'react';
import { SafeAreaView, Text, View, TouchableOpacity, ScrollView, TextInput, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import './i18n';

export default function App() {
  const { t, i18n } = useTranslation();
  const [status, setStatus] = useState('Idle');
  const [payload, setPayload] = useState('');
  const [usdValue, setUsdValue] = useState('');
  const [stats, setStats] = useState({ total: 0, core: 0, kairos: 0, maddie: 0 });

  const fetchStats = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/v1/ledger/stats');
      const data = await response.json();
      let total = 0;
      data.metrics.forEach(m => { total += m.total_usd; });
      setStats({ total, core: total * 0.5, kairos: total * 0.25, maddie: total * 0.25 });
    } catch (e) {
      console.log('Telemetry offline');
    }
  };

  useEffect(() => { fetchStats(); }, []);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'es-VE' : 'en');
  };

  const submitLedger = async (sector) => {
    if (!payload || !usdValue) return setStatus('Error: Empty Fields');
    setStatus('Transmitting...');
    try {
      const response = await fetch('http://127.0.0.1:8080/api/v1/ledger/entry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sector: sector, payload: payload, value_usd: parseFloat(usdValue) })
      });
      await response.json();
      setStatus(`Logged: ${sector}`);
      setPayload(''); setUsdValue('');
      fetchStats(); // Refresh dashboard
    } catch (error) { setStatus('Transmission Failed.'); }
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#050505' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: '#0f0', fontSize: 24, fontWeight: '900' }}>{t('title')}</Text>
          <TouchableOpacity onPress={toggleLang} style={{ backgroundColor: '#222', padding: 8, borderRadius: 4 }}>
            <Text style={{ color: '#fff' }}>{i18n.language === 'en' ? 'ES-VE' : 'EN'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={{ color: '#555', fontSize: 12, marginBottom: 20 }}>{t('gov')}</Text>

        {/* DASHBOARD SECTION */}
        <View style={{ backgroundColor: '#111', padding: 16, borderRadius: 12, marginBottom: 24, borderWidth: 1, borderColor: '#333' }}>
          <Text style={{ color: '#0f0', fontSize: 14, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10 }}>{t('dashboard')}</Text>
          <Text style={{ color: '#aaa', fontSize: 12 }}>{t('tev')}</Text>
          <Text style={{ color: '#fff', fontSize: 36, fontWeight: '900', marginBottom: 16 }}>${stats.total.toFixed(2)}</Text>
          
          <Text style={{ color: '#777', fontSize: 12, marginBottom: 8, textTransform: 'uppercase' }}>{t('equity')}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
            <Text style={{ color: '#ccc' }}>{t('trust')}</Text><Text style={{ color: '#0f0', fontWeight: 'bold' }}>${stats.core.toFixed(2)}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
            <Text style={{ color: '#ccc' }}>{t('kairos')}</Text><Text style={{ color: '#0f0', fontWeight: 'bold' }}>${stats.kairos.toFixed(2)}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#ccc' }}>{t('maddie')}</Text><Text style={{ color: '#0f0', fontWeight: 'bold' }}>${stats.maddie.toFixed(2)}</Text>
          </View>
        </View>

        {/* INPUT SECTION */}
        <TextInput style={{ backgroundColor: '#1a1a1a', color: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#333' }} placeholder={t('input_act')} placeholderTextColor="#666" value={payload} onChangeText={setPayload} />
        <TextInput style={{ backgroundColor: '#1a1a1a', color: '#fff', padding: 16, borderRadius: 8, marginBottom: 16, borderWidth: 1, borderColor: '#333' }} placeholder={t('input_val')} placeholderTextColor="#666" keyboardType="numeric" value={usdValue} onChangeText={setUsdValue} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          <TouchableOpacity onPress={() => submitLedger('Infrastructure')} style={{ flex: 1, backgroundColor: '#b8860b', padding: 16, borderRadius: 8, marginRight: 8, alignItems: 'center' }}><Text style={{ color: '#000', fontWeight: 'bold' }}>{t('btn_micro')}</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => submitLedger('Digital Asset')} style={{ flex: 1, backgroundColor: '#0f0', padding: 16, borderRadius: 8, marginLeft: 8, alignItems: 'center' }}><Text style={{ color: '#000', fontWeight: 'bold' }}>{t('btn_digital')}</Text></TouchableOpacity>
        </View>

        <Text style={{ color: '#ff0', fontSize: 12, marginTop: 10, textAlign: 'center' }}>{t('sys_log')} {status}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
