# AI Immersive Smart Tourism Platform - MVP

## 1) Prerequisites + Setup Commands

**Backend (Flask):**
```bash
mkdir backend && cd backend
python3 -m venv venv
source venv/bin/activate
pip install flask flask-cors openai gTTS python-dotenv
```

**Frontend (React Native / Expo):**
```bash
npx create-expo-app frontend -t expo-template-blank-typescript
cd frontend
npx expo install axios react-native-safe-area-context @react-navigation/native @react-navigation/native-stack expo-av
npm install @react-navigation/native @react-navigation/native-stack
```

## 2) Project Structure
```text
/my-tourism-app
  /backend
    app.py
    .env
    requirements.txt
  /frontend
    App.tsx
    /src
      /screens
        ProfileScreen.tsx
        PlanScreen.tsx
        PlaceDetailScreen.tsx
      /api
        client.ts
```

## 3) Backend Code (Flask)

**`/backend/.env`**
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

**`/backend/app.py`**
```python
import os
import uuid
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from gtts import gTTS
from dotenv import load_dotenv
import openai

load_dotenv()

app = Flask(__name__)
CORS(app)

# Abstraction for LLM to easily swap providers
def generate_llm_response(prompt: str) -> str:
    # Example using OpenAI. Swap this function's body for Gemini/Claude if needed.
    openai.api_key = os.getenv("OPENAI_API_KEY")
    try:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "system", "content": "You are an expert AI tour guide."},
                      {"role": "user", "content": prompt}]
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"Error generating response: {str(e)}"

# Mock Database (Huge Dataset Categorized by Budget and Region)
# In a real app, this is stored in a MySQL/MariaDB database.
MOCK_PLACES = {
    # LOW BUDGET
    "medina": {"id": "medina", "name": "Medina of Tunis", "desc": "Historic heart of Tunis, free to walk.", "budget": "Low", "category": "Activity", "region": "Tunis"},
    "safsaf": {"id": "safsaf", "name": "Café des Nattes & Saf Saf", "desc": "Cheap mint tea and local street food.", "budget": "Low", "category": "Food", "region": "La Marsa"},
    "marsabeach": {"id": "marsabeach", "name": "La Marsa Public Beach", "desc": "Free public beach.", "budget": "Low", "category": "Activity", "region": "La Marsa"},
    "fricassee": {"id": "fricassee", "name": "Local Fricassee Stand", "desc": "Cheap traditional sandwich.", "budget": "Low", "category": "Food", "region": "Tunis"},
    "belvedere": {"id": "belvedere", "name": "Belvedere Park", "desc": "Largest park in Tunis, free entry.", "budget": "Low", "category": "Activity", "region": "Tunis"},
    
    # MEDIUM BUDGET
    "bardo": {"id": "bardo", "name": "Bardo National Museum", "desc": "Famous for Roman mosaics. Moderate fee.", "budget": "Medium", "category": "Activity", "region": "Tunis"},
    "carthage": {"id": "carthage", "name": "Carthage Ruins", "desc": "Ancient Carthaginian empire center.", "budget": "Medium", "category": "Activity", "region": "Carthage"},
    "eljem": {"id": "eljem", "name": "El Jem Amphitheatre", "desc": "Massive Roman amphitheatre.", "budget": "Medium", "category": "Activity", "region": "El Jem"},
    "goulette": {"id": "goulette", "name": "La Goulette Seafood", "desc": "Mid-range seafood restaurants.", "budget": "Medium", "category": "Food", "region": "La Goulette"},
    "fondouk": {"id": "fondouk", "name": "Fondouk El Attarine", "desc": "Restored caravanserai serving lunch.", "budget": "Medium", "category": "Food", "region": "Tunis"},
    
    # HIGH BUDGET
    "dareljeld": {"id": "dareljeld", "name": "Dar El Jeld Restaurant", "desc": "Luxurious dining in the Medina.", "budget": "High", "category": "Food", "region": "Tunis"},
    "spa": {"id": "spa", "name": "The Residence Spa", "desc": "Premium thalassotherapy.", "budget": "High", "category": "Activity", "region": "Gammarth"},
    "yacht": {"id": "yacht", "name": "Private Yacht Gammarth", "desc": "Rent a private yacht.", "budget": "High", "category": "Activity", "region": "Gammarth"},
    "villadidon": {"id": "villadidon", "name": "Villa Didon Carthage", "desc": "High-end restaurant overlooking the bay.", "budget": "High", "category": "Food", "region": "Carthage"},
    "carthagevip": {"id": "carthagevip", "name": "Exclusive Carthage VIP Tour", "desc": "Private historian-led tour.", "budget": "High", "category": "Activity", "region": "Carthage"}
}

REGION_ZONES = {
  'Tunis': ['Tunis', 'Carthage', 'La Goulette'],
  'Carthage': ['Carthage', 'Sidi Bou Said', 'La Marsa', 'Gammarth', 'La Goulette', 'Tunis'],
  'Sidi Bou Said': ['Sidi Bou Said', 'Carthage', 'La Marsa', 'Gammarth', 'La Goulette'],
  'La Marsa': ['La Marsa', 'Sidi Bou Said', 'Carthage', 'Gammarth', 'La Soukra'],
  'Gammarth': ['Gammarth', 'La Marsa', 'Sidi Bou Said', 'Carthage', 'La Soukra'],
  'El Jem': ['El Jem'],
  'La Goulette': ['La Goulette', 'Carthage', 'Tunis'],
  'La Soukra': ['La Soukra', 'La Marsa', 'Gammarth']
}

@app.route('/api/places', methods=['GET'])
def get_places():
    budget = request.args.get('budget')
    region = request.args.get('region')
    
    # In a real app, this would be a SQL query:
    # SELECT * FROM places WHERE budget_level = ? AND region = ?
    
    places = list(MOCK_PLACES.values())
    if budget:
        places = [p for p in places if p['budget'] == budget]
    if region and region != 'Any':
        places = [p for p in places if p['region'] == region]
        
    return jsonify(places)

@app.route('/api/users', methods=['POST'])
def save_user():
    data = request.json
    # In a real app, this would be a SQL query:
    # INSERT INTO users (name, email, budget_preference) VALUES (?, ?, ?)
    return jsonify({"success": True, "message": "User saved"})

@app.route('/profile/plan', methods=['POST'])
def generate_plan():
    data = request.json
    days = int(data.get('days', 1))
    budget = data.get('budget', 'Medium')
    region = data.get('region', 'Any')
    
    # Save user details
    save_user_to_db(data.get('email', 'test@test.com'), budget)
    
    all_places = list(MOCK_PLACES.values())
    
    # Filter by budget
    budget_places = [p for p in all_places if p['budget'] == budget]
    if len(budget_places) < 4:
        budget_places.extend([p for p in all_places if p['budget'] == 'Medium' and p['budget'] != budget])
        
    # Filter by region
    available = budget_places
    if region != 'Any':
        available = [p for p in budget_places if p['region'] == region]
        if not available:
            available = budget_places # fallback
            
    unique_regions = list(set([p['region'] for p in available]))
    used_ids = set()
    
    def get_unused(pool, fallback_pool):
        for p in pool:
            if p['id'] not in used_ids:
                used_ids.add(p['id'])
                return p
        for p in fallback_pool:
            if p['id'] not in used_ids:
                used_ids.add(p['id'])
                return p
        return pool[0] if pool else None

    itinerary = []
    
    for day in range(1, days + 1):
        # Pick a region for this specific day to keep travel realistic
        day_region = region if region != 'Any' else unique_regions[(day - 1) % len(unique_regions)]
        
        # Get places for this day's region AND closer regions
        allowed_regions = REGION_ZONES.get(day_region, [day_region])
        day_places = [p for p in available if p['region'] in allowed_regions]
        
        if not day_places: day_places = available # fallback
        
        activities = [p for p in day_places if p['category'] == 'Activity']
        foods = [p for p in day_places if p['category'] == 'Food']
        
        # Fallbacks
        all_activities = [p for p in available if p['category'] == 'Activity']
        all_foods = [p for p in available if p['category'] == 'Food']
        
        slots = []
        # Morning
        slots.append({"time": "09:00 AM", "place": get_unused(activities, all_activities)})
        # Lunch
        slots.append({"time": "12:30 PM", "place": get_unused(foods, all_foods)})
        # Afternoon
        slots.append({"time": "03:00 PM", "place": get_unused(activities, all_activities)})
        # Dinner
        slots.append({"time": "07:30 PM", "place": get_unused(foods, all_foods)})
        
        itinerary.append({"day": day, "slots": slots})
        
    return jsonify({"itinerary": itinerary})

@app.route('/guide/chat', methods=['POST'])
def guide_chat():
    data = request.json
    place_name = data.get('place_name', 'Tunisia')
    question = data.get('question', '')
    
    prompt = f"I am visiting {place_name}. {question}"
    answer = generate_llm_response(prompt)
    
    return jsonify({"answer": answer})

@app.route('/guide/tts', methods=['POST'])
def guide_tts():
    data = request.json
    text = data.get('text', 'Hello')
    
    tts = gTTS(text=text, lang='en')
    filename = f"/tmp/{uuid.uuid4()}.mp3"
    tts.save(filename)
    
    return send_file(filename, mimetype="audio/mpeg")

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.getenv('PORT', 5000)), debug=True)
```

**Run Instructions (Backend):**
```bash
cd backend
python app.py
```

## 4) Frontend Code (Expo RN)

**`/frontend/src/api/client.ts`**
```typescript
import axios from 'axios';

// Replace with your computer's local IP address if testing on a physical device
const API_URL = 'http://127.0.0.1:5000'; 

export const apiClient = axios.create({
  baseURL: API_URL,
});
```

**`/frontend/App.tsx`**
```tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from './src/screens/ProfileScreen';
import PlanScreen from './src/screens/PlanScreen';
import PlaceDetailScreen from './src/screens/PlaceDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Profile">
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Smart Planner' }} />
        <Stack.Screen name="Plan" component={PlanScreen} options={{ title: 'Your Itinerary' }} />
        <Stack.Screen name="PlaceDetail" component={PlaceDetailScreen} options={{ title: 'Place Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

**`/frontend/src/screens/ProfileScreen.tsx`**
```tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch } from 'react-native';
import { apiClient } from '../api/client';

export default function ProfileScreen({ navigation }: any) {
  const [days, setDays] = useState('2');
  const [budget, setBudget] = useState('Medium');
  const [eco, setEco] = useState(true);

  const handleGenerate = async () => {
    try {
      const res = await apiClient.post('/profile/plan', {
        days: parseInt(days),
        budget,
        eco
      });
      navigation.navigate('Plan', { itinerary: res.data.itinerary });
    } catch (error) {
      console.error(error);
      alert('Error generating plan');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>How many days?</Text>
      <TextInput style={styles.input} value={days} onChangeText={setDays} keyboardType="numeric" />
      
      <Text style={styles.label}>Budget</Text>
      <TextInput style={styles.input} value={budget} onChangeText={setBudget} />
      
      <View style={styles.switchContainer}>
        <Text style={styles.label}>Eco-friendly transport?</Text>
        <Switch value={eco} onValueChange={setEco} />
      </View>

      <Button title="Generate Itinerary" onPress={handleGenerate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 16, marginTop: 15, marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5 },
  switchContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 15, marginBottom: 20 }
});
```

**`/frontend/src/screens/PlanScreen.tsx`**
```tsx
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function PlanScreen({ route, navigation }: any) {
  const { itinerary } = route.params;

  const renderDay = ({ item }: any) => (
    <View style={styles.dayContainer}>
      <Text style={styles.dayTitle}>Day {item.day}</Text>
      {item.slots.map((slot: any, index: number) => (
        <TouchableOpacity 
          key={index} 
          style={styles.slot}
          onPress={() => navigation.navigate('PlaceDetail', { place: slot.place })}
        >
          <Text style={styles.time}>{slot.time}</Text>
          <Text style={styles.placeName}>{slot.place.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList data={itinerary} keyExtractor={(item) => item.day.toString()} renderItem={renderDay} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  dayContainer: { marginBottom: 20 },
  dayTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  slot: { padding: 15, backgroundColor: '#f0f0f0', borderRadius: 8, marginBottom: 10 },
  time: { fontSize: 14, color: '#666' },
  placeName: { fontSize: 16, fontWeight: 'bold' }
});
```

**`/frontend/src/screens/PlaceDetailScreen.tsx`**
```tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { apiClient } from '../api/client';

export default function PlaceDetailScreen({ route }: any) {
  const { place } = route.params;
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<{q: string, a: string}[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question) return;
    setLoading(true);
    try {
      const res = await apiClient.post('/guide/chat', {
        place_name: place.name,
        question
      });
      setChatHistory([...chatHistory, { q: question, a: res.data.answer }]);
      setQuestion('');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to get answer');
    }
    setLoading(false);
  };

  const handleListen = async (text: string) => {
    try {
      const res = await apiClient.post('/guide/tts', { text }, { responseType: 'blob' });
      
      // In a real RN app, handling blobs to audio requires saving to FileSystem first.
      // For MVP simplicity, if your backend returns a URL instead of a blob, you can play it directly:
      // const { sound } = await Audio.Sound.createAsync({ uri: res.data.audio_url });
      
      Alert.alert('TTS Triggered', 'Audio received from server. (Requires FileSystem save to play blob in Expo)');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{place.name}</Text>
      <Text style={styles.desc}>{place.desc}</Text>
      
      <View style={styles.arButton}>
        <Button title="AR Experience (Coming Soon)" onPress={() => Alert.alert('AR', 'Coming soon!')} color="#841584" />
      </View>

      <Text style={styles.sectionTitle}>Ask the AI Guide</Text>
      {chatHistory.map((chat, i) => (
        <View key={i} style={styles.chatBubble}>
          <Text style={styles.q}>You: {chat.q}</Text>
          <Text style={styles.a}>Guide: {chat.a}</Text>
          <Button title="Listen" onPress={() => handleListen(chat.a)} />
        </View>
      ))}

      <TextInput 
        style={styles.input} 
        value={question} 
        onChangeText={setQuestion} 
        placeholder="What is the history of this place?" 
      />
      <Button title={loading ? "Asking..." : "Ask"} onPress={handleAsk} disabled={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  desc: { fontSize: 16, color: '#444', marginBottom: 20 },
  arButton: { marginBottom: 30 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  chatBubble: { backgroundColor: '#e1f5fe', padding: 10, borderRadius: 8, marginBottom: 10 },
  q: { fontWeight: 'bold', marginBottom: 5 },
  a: { marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 10 }
});
```

**Run Instructions (Frontend):**
```bash
cd frontend
npx expo start
```

## 5) Quick Test Flow
1. Open the app (Profile Screen). Enter `2` days, click "Generate Itinerary".
2. The app calls `POST /profile/plan` and navigates to the Plan Screen showing Day 1 and Day 2 with places like Bardo and Carthage.
3. Tap on "Bardo National Museum".
4. You see the description and the "AR Experience (Coming Soon)" button.
5. Type "Who built this?" and tap "Ask".
6. The app calls `POST /guide/chat`, displays the LLM response.
7. Tap "Listen" under the response to call `POST /guide/tts`.

## 6) Next Steps
1. **Replace Mock DB:** Connect Flask to PostgreSQL/MongoDB for real POI data.
2. **TTS Audio Playback:** Update the Expo app to save the TTS blob to `expo-file-system` and play it via `expo-av`.
3. **AR Integration:** Eject to bare workflow or use Expo config plugins to integrate ViroReact or ARCore/ARKit.
4. **LLM Context:** Pass the user's profile (budget, eco-preference) into the LLM prompt for personalized answers.
5. **Authentication:** Add Firebase Auth or JWT to save user itineraries.

---

## Phase 2: Implementing Next Steps

Here is how you can implement the next steps in your React Native + Flask stack:

### 1. Authentication (Firebase Auth in React Native)

Install Firebase in your Expo project:
```bash
npx expo install firebase
```

Create `src/api/firebase.ts`:
```typescript
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
```

Update `App.tsx` to include an Auth Screen:
```tsx
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/api/firebase';

// Inside your App component:
const [user, setUser] = useState(null);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });
  return unsubscribe;
}, []);

// Render AuthScreen if !user, else render the main Stack
```

### 2. Real Database (PostgreSQL + SQLAlchemy in Flask)

Install SQLAlchemy and Psycopg2:
```bash
pip install flask-sqlalchemy psycopg2-binary
```

Update `app.py` to use a real database:
```python
from flask_sqlalchemy import SQLAlchemy

app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://user:password@localhost/tourism_db'
db = SQLAlchemy(app)

class Place(db.Model):
    id = db.Column(db.String(50), primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    desc = db.Column(db.Text, nullable=False)
    is_eco_friendly = db.Column(db.Boolean, default=False)
    budget_level = db.Column(db.String(20), default='Medium')

# Run db.create_all() to initialize tables
```

### 3. Contextual LLM Prompts (Flask)

Update the `/guide/chat` endpoint to accept the user's profile and inject it into the prompt:

```python
@app.route('/guide/chat', methods=['POST'])
def guide_chat():
    data = request.json
    place_name = data.get('place_name', 'Tunisia')
    question = data.get('question', '')
    profile = data.get('profile', {}) # e.g., {"budget": "Low", "eco": True}
    
    context = ""
    if profile:
        eco_str = "eco-friendly" if profile.get('eco') else "standard"
        context = f"The tourist has a {profile.get('budget')} budget and prefers {eco_str} transport."
    
    prompt = f"I am visiting {place_name}. {context} {question}"
    answer = generate_llm_response(prompt)
    
    return jsonify({"answer": answer})
```
