import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEMES = {
  Light: { bg: '#F5F7FA', card: '#FFFFFF', line: '#DDE3EC', text: '#14233B', muted: '#52627A', accent: '#1D4ED8', onAccent: '#FFFFFF', soft: '#E0EAFF', softInk: '#1E40AF', off: '#E5E9F0' },
  Dark: { bg: '#0F141C', card: '#1A212D', line: '#2C3646', text: '#F1F4F8', muted: '#A9B4C4', accent: '#6EA8FF', onAccent: '#0B1220', soft: '#24344F', softInk: '#CFE0FF', off: '#2C3646' },
  Neon: { bg: '#07070D', card: '#12121F', line: '#FF3DCB', text: '#FFFFFF', muted: '#B9F6FF', accent: '#39FF88', onAccent: '#04140A', soft: '#3A1236', softInk: '#FFB3EA', off: '#262640' },
  Ocean: { bg: '#E8F6F8', card: '#FFFFFF', line: '#BFE0E6', text: '#0B3440', muted: '#3F6470', accent: '#0E7490', onAccent: '#FFFFFF', soft: '#CFF0F5', softInk: '#155E75', off: '#DCEBEE' },
  Sunset: { bg: '#FFF3EC', card: '#FFFFFF', line: '#F5D3C2', text: '#3F1D14', muted: '#7A5246', accent: '#C2410C', onAccent: '#FFFFFF', soft: '#FFE2D1', softInk: '#9A3412', off: '#F3E4DD' },
  Forest: { bg: '#10201A', card: '#1A2F26', line: '#2F4A3D', text: '#EEF7F1', muted: '#A8C5B6', accent: '#7DDC9C', onAccent: '#08150E', soft: '#264537', softInk: '#C9F2D8', off: '#2F4A3D' },
};

const DARK_THEMES = ['Dark', 'Neon', 'Forest'];

const PAGES = {
  Apps: {
    title: "App blocker",
    note: "Keep 18+ apps off your teen's phone",
    yes: "Blocked",
    no: "Allowed",
    rows: [
      ["Dating apps","All apps rated 18+"],
      ["Random video chat","Chat with strangers"],
      ["Anonymous messaging","Hidden identities"],
      ["New 18+ installs","Block before download"],
    ],
  },
  Web: {
    title: "Web filter",
    note: "Adult sites stay out of reach",
    yes: "On",
    no: "Off",
    rows: [
      ["Adult content","Explicit websites"],
      ["Safe search","Filtered search results"],
      ["Gambling","Betting websites"],
      ["Filter bypass","Proxy and VPN sites"],
    ],
  },
  People: {
    title: "Stranger shield",
    note: "Only trusted people get through",
    yes: "On",
    no: "Off",
    rows: [
      ["Unknown messages","Hold for review"],
      ["Unknown calls","Silence numbers not saved"],
      ["Friend requests","Ask a parent first"],
      ["Photo requests","Warn before sharing"],
    ],
  },
};

const ALERTS = [
  { name: 'Stranger contact', note: 'An unknown account tried to chat', level: 'High', tint: '#FDECEC', ink: '#991B1B' },
  { name: 'Dating app install', note: 'A download was blocked', level: 'Medium', tint: '#FEF3C7', ink: '#854D0E' },
  { name: 'Adult site visit', note: 'The web filter stopped a page', level: 'Low', tint: '#E0EAFF', ink: '#1E40AF' },
];

const TILES = [
  ['Apps', 'Block 18+ dating apps'],
  ['Web', 'Filter adult sites'],
  ['People', 'Stop stranger contact'],
  ['Alerts', 'Review risk alerts'],
];

const TABS = ['Home', 'Apps', 'Web', 'People', 'Alerts', 'Theme'];

const STORE = 'happy-family';
const DEFAULTS = { theme: 'Light', shield: true, off: {}, done: {} };

export default function App() {
  const [saved, setSaved] = useState(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState('Home');

  useEffect(() => {
    AsyncStorage.getItem(STORE)
      .then((raw) => raw && setSaved({ ...DEFAULTS, ...JSON.parse(raw) }))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(STORE, JSON.stringify(saved)).catch(() => {});
  }, [saved, ready]);

  if (!ready) return null;

  const t = THEMES[saved.theme] || THEMES.Light;
  const update = (patch) => setSaved((s) => ({ ...s, ...patch }));
  const flip = (group, key) =>
    setSaved((s) => ({ ...s, [group]: { ...s[group], [key]: !s[group][key] } }));

  const card = [styles.card, { backgroundColor: t.card, borderColor: t.line }];
  const text = { color: t.text };
  const muted = [styles.muted, { color: t.muted }];

  const Button = ({ label, active = true, onPress, style, accessibilityLabel }) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.button, { backgroundColor: active ? t.accent : t.off }, style]}
    >
      <Text style={[styles.buttonText, { color: active ? t.onAccent : t.text }]}>{label}</Text>
    </Pressable>
  );

  const header = (title, note) => (
    <View>
      <Text style={[styles.title, text]}>{title}</Text>
      {note ? <Text style={muted}>{note}</Text> : null}
    </View>
  );

  const demo = (
    <Text style={[styles.demo, { backgroundColor: t.soft, color: t.softInk }]}>
      Demo: nothing on any phone is blocked or monitored.
    </Text>
  );

  let screen;
  if (tab === 'Home') {
    screen = (
      <>
        {header('Happy Family')}
        {demo}
        <View style={[card, styles.center]}>
          <View style={[styles.badge, { backgroundColor: saved.shield ? t.accent : '#D97706' }]}>
            <Text style={[styles.badgeText, { color: t.onAccent }]}>{saved.shield ? '✓' : 'II'}</Text>
          </View>
          <Text style={[styles.status, text]}>{saved.shield ? 'Shield is on' : 'Shield paused'}</Text>
          <Text style={muted}>Teen's phone (sample)</Text>
          <Button
            label={saved.shield ? 'Pause shield' : 'Turn shield on'}
            onPress={() => update({ shield: !saved.shield })}
          />
        </View>
        <View style={styles.grid}>
          {TILES.map(([name, note]) => (
            <Pressable key={name} accessibilityRole="button" onPress={() => setTab(name)} style={[card, styles.half]}>
              <Text style={[styles.itemName, text]}>{name}</Text>
              <Text style={muted}>{note}</Text>
            </Pressable>
          ))}
        </View>
      </>
    );
  } else if (PAGES[tab]) {
    const page = PAGES[tab];
    screen = (
      <>
        {header(page.title, page.note)}
        {demo}
        {page.rows.map(([name, note], i) => {
          const key = tab + i;
          const on = !saved.off[key];
          return (
            <View key={key} style={[card, styles.row]}>
              <View style={styles.grow}>
                <Text style={[styles.itemName, text]}>{name}</Text>
                <Text style={muted}>{note}</Text>
              </View>
              <Button
                label={on ? page.yes : page.no}
                active={on}
                accessibilityLabel={`${page.title}: ${name}, ${on ? page.yes : page.no}`}
                onPress={() => flip('off', key)}
                style={styles.toggle}
              />
            </View>
          );
        })}
      </>
    );
  } else if (tab === 'Alerts') {
    screen = (
      <>
        {header('Risk alerts', 'You see the risk type, not private messages')}
        <Text style={muted}>Sample alerts, not real activity.</Text>
        {ALERTS.map((a, i) => (
          <View key={a.name} style={card}>
            <View style={styles.row}>
              <Text style={[styles.itemName, styles.grow, text]}>{a.name}</Text>
              <Text style={[styles.tag, { backgroundColor: a.tint, color: a.ink }]}>{a.level}</Text>
            </View>
            <Text style={muted}>{a.note}</Text>
            <Button
              label={saved.done[i] ? 'Reviewed' : 'Mark as reviewed'}
              active={!saved.done[i]}
              onPress={() => flip('done', i)}
            />
          </View>
        ))}
      </>
    );
  } else {
    screen = (
      <>
        {header('Themes', 'Pick a look for the whole app')}
        <View style={styles.grid}>
          {Object.entries(THEMES).map(([name, c]) => (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityState={{ selected: name === saved.theme }}
              onPress={() => update({ theme: name })}
              style={[styles.card, styles.half, { backgroundColor: c.bg, borderWidth: 3, borderColor: name === saved.theme ? c.accent : c.line }]}
            >
              <View style={[styles.swatch, { backgroundColor: c.accent }]} />
              <Text style={[styles.itemName, { color: c.text }]}>{name}{name === saved.theme ? ' ✓' : ''}</Text>
            </Pressable>
          ))}
        </View>
      </>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.grow, { backgroundColor: t.bg }]}>
        <StatusBar style={DARK_THEMES.includes(saved.theme) ? 'light' : 'dark'} />
        <ScrollView key={tab} contentContainerStyle={styles.content}>{screen}</ScrollView>
        <View style={[styles.nav, { backgroundColor: t.card, borderTopColor: t.line }]}>
          {TABS.map((name) => (
            <Pressable
              key={name}
              accessibilityRole="tab"
              accessibilityState={{ selected: name === tab }}
              onPress={() => setTab(name)}
              style={[styles.tab, name === tab && { backgroundColor: t.soft }]}
            >
              <Text numberOfLines={1} style={[styles.tabText, { color: name === tab ? t.softInk : t.muted }]}>{name}</Text>
            </Pressable>
          ))}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  grow: { flex: 1 },
  content: { padding: 16, gap: 12 },
  card: { borderWidth: 1, borderRadius: 12, padding: 16, gap: 10 },
  center: { alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  half: { width: '48%' },
  title: { fontSize: 24, fontWeight: '700' },
  status: { fontSize: 22, fontWeight: '700' },
  itemName: { fontSize: 15, fontWeight: '600' },
  muted: { fontSize: 13 },
  demo: { fontSize: 13, fontWeight: '600', padding: 10, borderRadius: 8, overflow: 'hidden' },
  badge: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 32, fontWeight: '700' },
  button: { minHeight: 44, borderRadius: 8, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 13, fontWeight: '600' },
  toggle: { width: 92 },
  tag: { fontSize: 12, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, overflow: 'hidden' },
  swatch: { height: 40, borderRadius: 8 },
  nav: { flexDirection: 'row', borderTopWidth: 1, padding: 6 },
  tab: { flex: 1, minHeight: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  tabText: { fontSize: 12, fontWeight: '600' },
});
