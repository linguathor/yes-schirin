import React, { useState } from 'react';
import {
  CheckSquare, Users, Calendar, BookOpen,
  Target, TrendingUp, Plus, Trash2,
  ChevronRight, Award, Anchor, MapPin, CheckCircle
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // --- ZUSTANDSVERWALTUNG (Im Speicher) ---

  // 1. Profil & Ziele
  const [profile, setProfile] = useState({
    name: '',
    goal90: '',
    nextCruise: '',
    why: '',
    storyWhen: '',
    storyWhere: '',
    storyDates: '',
    storyWho: ''
  });

  // 2. Startcheckliste
  const [checklist, setChecklist] = useState([
    { id: 1,  text: 'Profilbild im Backoffice aktualisiert',                          done: false },
    { id: 2,  text: 'Vor- und Nachname überprüft (wie im Reisepass)',                 done: false },
    { id: 3,  text: 'Empfehlungslink erstellt',                                        done: false },
    { id: 4,  text: 'Wallet ("Meine Brieftasche") eingerichtet',                      done: false },
    { id: 5,  text: 'Wiederkehrende Zahlung unter "Rechnungen" eingerichtet',         done: false },
    { id: 6,  text: 'Grundausbildung im Backoffice abgeschlossen',                    done: false },
    { id: 7,  text: 'Führungsakademie im Backoffice abgeschlossen',                   done: false },
    { id: 8,  text: 'Registrierung auf www.yessmovement.org',                         done: false },
    { id: 9,  text: 'Trainingszeiten überprüft',                                       done: false },
    { id: 10, text: 'Unternehmensstruktur und aufsteigende Ränge kennenlernen',       done: false },
  ]);

  // 3. Kontakte
  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '', status: 'Neu' });

  // 4. Tagesprotokoll (90 Tage)
  const [currentDay, setCurrentDay] = useState(1);
  const [dailyLogs, setDailyLogs] = useState({});

  // 5. Veranstaltungen
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ date: '', location: '', presenters: '', guests: '' });

  // --- HANDLER ---

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const toggleChecklist = (id) => {
    setChecklist(checklist.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const addContact = (e) => {
    e.preventDefault();
    if (!newContact.name) return;
    setContacts([...contacts, { ...newContact, id: Date.now() }]);
    setNewContact({ name: '', phone: '', status: 'Neu' });
  };

  const updateContactStatus = (id, newStatus) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const getDayLog = (day) => {
    return dailyLogs[day] || {
      habits: { social: false, audio: false, reading: false, exercise: false, water: false },
      metrics: { contacted: 0, presented: 0, closedYes: 0, closedNo: 0, closedReschedule: 0, newAdded: 0 }
    };
  };

  const updateDayLog = (day, category, field, value) => {
    const currentLog = getDayLog(day);
    setDailyLogs({
      ...dailyLogs,
      [day]: {
        ...currentLog,
        [category]: {
          ...currentLog[category],
          [field]: value
        }
      }
    });
  };

  const addEvent = (e) => {
    e.preventDefault();
    if (!newEvent.date || !newEvent.location) return;
    setEvents([...events, { ...newEvent, id: Date.now() }]);
    setNewEvent({ date: '', location: '', presenters: '', guests: '' });
  };

  const deleteEvent = (id) => {
    setEvents(events.filter(ev => ev.id !== id));
  };

  // --- RENDER-FUNKTIONEN ---

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2">Radikale Duplizierung</h2>
        <p className="text-blue-100 mb-6">Dein 90-Tage-Plan zur Transformation deines Business und deines Lebens.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
            <label className="block text-sm font-medium text-blue-100 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              className="w-full bg-transparent border-b border-white/30 focus:border-white outline-none text-xl font-semibold placeholder-blue-300"
              placeholder="Dein Name..."
            />
          </div>
          <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
            <label className="block text-sm font-medium text-blue-100 mb-1">Mein Ziel in 90 Tagen</label>
            <input
              type="text"
              name="goal90"
              value={profile.goal90}
              onChange={handleProfileChange}
              className="w-full bg-transparent border-b border-white/30 focus:border-white outline-none text-xl font-semibold placeholder-blue-300"
              placeholder="z.B.: Rang Marketing Direktor"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6 border-b pb-4">
            <Target className="text-amber-500" size={24} />
            <h3 className="text-xl font-bold text-slate-800">Schreibe DEIN WARUM</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                Was möchtest du mit Zeit, Geld und Urlaub erreichen?
              </label>
              <textarea
                name="why"
                value={profile.why}
                onChange={handleProfileChange}
                rows="3"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="Schreib von Herzen..."
              ></textarea>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6 border-b pb-4">
            <Anchor className="text-blue-500" size={24} />
            <h3 className="text-xl font-bold text-slate-800">Deine Geschichte &amp; Nächste Reise</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Wann buchst du?</label>
              <input
                type="text"
                name="storyWhen"
                value={profile.storyWhen}
                onChange={handleProfileChange}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Wohin gehst du?</label>
              <input
                type="text"
                name="storyWhere"
                value={profile.storyWhere}
                onChange={handleProfileChange}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Reisedaten</label>
              <input
                type="text"
                name="storyDates"
                value={profile.storyDates}
                onChange={handleProfileChange}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Mit wem reist du?</label>
              <input
                type="text"
                name="storyWho"
                value={profile.storyWho}
                onChange={handleProfileChange}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderChecklist = () => {
    const completedCount = checklist.filter(c => c.done).length;
    const progress = Math.round((completedCount / checklist.length) * 100);

    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <CheckSquare className="text-blue-500" /> Vor dem Start
            </h2>
            <p className="text-slate-500 mt-1">Bitte überprüfe diese Punkte, bevor du loslegt.</p>
          </div>
          <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl">
            <span className="text-2xl font-bold text-blue-600">{progress}%</span>
            <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {checklist.map(item => (
            <label
              key={item.id}
              className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                item.done
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div className="mt-0.5">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleChecklist(item.id)}
                  className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
              </div>
              <span className={`flex-1 font-medium ${item.done ? 'text-blue-800 line-through opacity-70' : 'text-slate-700'}`}>
                {item.text}
              </span>
            </label>
          ))}
        </div>
      </div>
    );
  };

  const renderContacts = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-fade-in flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-2">
          <Users className="text-blue-500" /> Kontaktliste
        </h2>
        <p className="text-slate-500">Höre nie auf, neue Personen auf deine Liste zu setzen.</p>
      </div>

      <form onSubmit={addContact} className="flex gap-3 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <input
          type="text"
          placeholder="Name des Kontakts"
          value={newContact.name}
          onChange={e => setNewContact({ ...newContact, name: e.target.value })}
          className="flex-1 rounded-lg border border-slate-200 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Telefon / Notizen"
          value={newContact.phone}
          onChange={e => setNewContact({ ...newContact, phone: e.target.value })}
          className="flex-1 rounded-lg border border-slate-200 p-2.5 outline-none focus:ring-2 focus:ring-blue-500 hidden sm:block"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <Plus size={18} /> <span className="hidden sm:inline">Hinzufügen</span>
        </button>
      </form>

      <div className="flex-1 overflow-auto rounded-xl border border-slate-200">
        {contacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
            <Users size={48} className="mb-4 opacity-20" />
            <p>Deine Kontaktliste ist leer.</p>
            <p className="text-sm">Füge Kontakte aus deinem Adressbuch oder sozialen Netzwerken hinzu.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 sticky top-0 border-b border-slate-200">
              <tr>
                <th className="p-4 font-semibold text-slate-600">Name</th>
                <th className="p-4 font-semibold text-slate-600 hidden sm:table-cell">Details</th>
                <th className="p-4 font-semibold text-slate-600">Status</th>
                <th className="p-4 font-semibold text-slate-600 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {contacts.map(contact => (
                <tr key={contact.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-800">{contact.name}</td>
                  <td className="p-4 text-slate-500 hidden sm:table-cell">{contact.phone}</td>
                  <td className="p-4">
                    <select
                      value={contact.status}
                      onChange={(e) => updateContactStatus(contact.id, e.target.value)}
                      className={`rounded-lg border-none text-sm font-medium p-2 outline-none cursor-pointer ${
                        contact.status === 'Neu'                   ? 'bg-slate-100 text-slate-600'   :
                        contact.status === 'Kontaktiert'           ? 'bg-amber-100 text-amber-700'   :
                        contact.status === 'Präsentiert'           ? 'bg-blue-100 text-blue-700'     :
                        contact.status === 'Abgeschlossen - Ja'   ? 'bg-green-100 text-green-700'   :
                        contact.status === 'Abgeschlossen - Nein' ? 'bg-red-100 text-red-700'       :
                                                                      'bg-purple-100 text-purple-700'
                      }`}
                    >
                      <option value="Neu">Neue Liste</option>
                      <option value="Kontaktiert">Kontaktiert</option>
                      <option value="Präsentiert">Präsentiert</option>
                      <option value="Abgeschlossen - Ja">Abgeschlossen – Ja</option>
                      <option value="Abgeschlossen - Nein">Abgeschlossen – Nein</option>
                      <option value="Neu planen">Neu planen</option>
                    </select>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => deleteContact(contact.id)}
                      className="text-slate-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );

  const renderDailyLog = () => {
    const log = getDayLog(currentDay);

    return (
      <div className="animate-fade-in flex flex-col md:flex-row gap-6">
        {/* Tages-Seitenleiste */}
        <div className="w-full md:w-64 bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex-shrink-0 h-48 md:h-[calc(100vh-8rem)] overflow-y-auto">
          <h3 className="font-bold text-slate-800 mb-4 sticky top-0 bg-white pb-2 border-b">
            Tag für Tag (90 Tage)
          </h3>
          <div className="grid grid-cols-5 md:grid-cols-4 gap-2">
            {Array.from({ length: 90 }, (_, i) => i + 1).map(day => {
              const hasData = dailyLogs[day];
              return (
                <button
                  key={day}
                  onClick={() => setCurrentDay(day)}
                  className={`aspect-square rounded-lg flex items-center justify-center font-medium text-sm transition-all ${
                    currentDay === day
                      ? 'bg-blue-600 text-white shadow-md transform scale-105'
                      : hasData
                        ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inhalt des ausgewählten Tages */}
        <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 overflow-y-auto h-[calc(100vh-8rem)]">
          <div className="flex items-center justify-between border-b pb-4 mb-6">
            <h2 className="text-3xl font-bold text-blue-600 flex items-center gap-3">
              <TrendingUp /> Tagebuch – Tag {currentDay}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Gewohnheiten */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} /> Erfolgsgewohnheiten
              </h3>
              <div className="space-y-3">
                {[
                  { id: 'social',   label: 'Aktiv in sozialen Netzwerken' },
                  { id: 'audio',    label: 'Audio / Video Yess Movement' },
                  { id: 'reading',  label: 'Lesen (Pflichtlektüre)' },
                  { id: 'exercise', label: '30 Min. Sport' },
                  { id: 'water',    label: '2 L Wasser' },
                ].map(habit => (
                  <label
                    key={habit.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                      log.habits[habit.id]
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={log.habits[habit.id] || false}
                      onChange={(e) => updateDayLog(currentDay, 'habits', habit.id, e.target.checked)}
                      className="w-5 h-5 rounded text-green-600 focus:ring-green-500"
                    />
                    <span className="font-medium">{habit.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Kennzahlen */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Target className="text-red-500" size={20} /> Tagesproduktion
              </h3>
              <div className="space-y-4">
                {[
                  { id: 'contacted',        label: 'Kontaktierte / Bestätigte Personen', color: 'blue'   },
                  { id: 'presented',        label: 'Präsentierte Personen',               color: 'purple' },
                  { id: 'closedYes',        label: 'Abgeschlossen – JA',                  color: 'green'  },
                  { id: 'closedNo',         label: 'Abgeschlossen – NEIN',                color: 'red'    },
                  { id: 'closedReschedule', label: 'Abgeschlossen – NEU PLANEN',          color: 'amber'  },
                  { id: 'newAdded',         label: 'Neue zur Liste hinzugefügt',          color: 'slate'  },
                ].map(metric => (
                  <div
                    key={metric.id}
                    className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200"
                  >
                    <span className="font-medium text-slate-700">{metric.label}</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateDayLog(currentDay, 'metrics', metric.id, Math.max(0, (log.metrics[metric.id] || 0) - 1))}
                        className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-bold"
                      >-</button>
                      <span className="w-8 text-center font-bold text-lg">{log.metrics[metric.id] || 0}</span>
                      <button
                        onClick={() => updateDayLog(currentDay, 'metrics', metric.id, (log.metrics[metric.id] || 0) + 1)}
                        className="w-8 h-8 rounded-full text-white flex items-center justify-center font-bold"
                        style={{
                          backgroundColor:
                            metric.color === 'blue'   ? '#3b82f6' :
                            metric.color === 'purple' ? '#a855f7' :
                            metric.color === 'green'  ? '#22c55e' :
                            metric.color === 'red'    ? '#ef4444' :
                            metric.color === 'amber'  ? '#f59e0b' :
                                                        '#64748b'
                        }}
                      >+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderEvents = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-fade-in flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-2">
          <Calendar className="text-blue-500" /> Bevorstehende Veranstaltungen
        </h2>
        <p className="text-slate-500">Erfasse deine Veranstaltungen und Gäste zur Nachverfolgung.</p>
      </div>

      <form onSubmit={addEvent} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <input
          type="date"
          value={newEvent.date}
          onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
          className="rounded-lg border border-slate-200 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Ort / Adresse"
          value={newEvent.location}
          onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
          className="rounded-lg border border-slate-200 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Referenten"
          value={newEvent.presenters}
          onChange={e => setNewEvent({ ...newEvent, presenters: e.target.value })}
          className="rounded-lg border border-slate-200 p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={18} /> Veranstaltung erstellen
        </button>
      </form>

      <div className="flex-1 overflow-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center h-48 text-slate-400 p-8 text-center">
            <Calendar size={48} className="mb-4 opacity-20" />
            <p>Du hast noch keine Veranstaltungen erfasst.</p>
          </div>
        ) : (
          events.map(event => (
            <div key={event.id} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col">
              <div className="bg-blue-50 p-4 border-b border-slate-200 flex justify-between items-start">
                <div>
                  <div className="font-bold text-blue-900 mb-1">{event.date || 'Datum noch offen'}</div>
                  <div className="text-sm flex items-center gap-1 text-blue-700">
                    <MapPin size={14} /> {event.location || 'Ort'}
                  </div>
                </div>
                <button onClick={() => deleteEvent(event.id)} className="text-slate-400 hover:text-red-500 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="mb-4">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                    Referenten / Aufbau
                  </span>
                  <div className="text-sm text-slate-800 bg-slate-50 p-2 rounded">
                    {event.presenters || 'Keine'}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                    Gästeliste
                  </span>
                  <textarea
                    placeholder="Schreibe hier deine Gäste..."
                    className="w-full h-full min-h-[100px] text-sm rounded border border-slate-200 p-2 outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-slate-50"
                    defaultValue={event.guests}
                  ></textarea>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Award className="text-blue-500" /> Das Erfolgs-System
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
            <h3 className="font-bold text-blue-900 mb-2">A. Kontaktieren &amp; Einladen</h3>
            <p className="text-sm text-blue-800/80">
              Die wichtigste Fähigkeit. 80 % deiner Anfangsenergie gehört hierhin.
              Erstelle deine Liste und überspringe diesen Schritt nicht.
            </p>
          </div>
          <div className="bg-purple-50 p-5 rounded-xl border border-purple-100">
            <h3 className="font-bold text-purple-900 mb-2">B. Präsentieren</h3>
            <p className="text-sm text-purple-800/80">
              Nutze deinen Sponsor, Tools, Videos und Zoom als Hebel.
              Höre zu, wie andere präsentieren, und lerne dabei.
            </p>
          </div>
          <div className="bg-green-50 p-5 rounded-xl border border-green-100">
            <h3 className="font-bold text-green-900 mb-2">C. Abschließen</h3>
            <p className="text-sm text-green-800/80">
              Überzeuge nicht – lass nachdenken. Hilf ihnen durch Fragen
              und stärke ihr Vertrauen, die beste Entscheidung zu treffen.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Pflichtlektüre</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { title: 'Wie man Freunde gewinnt', author: 'Dale Carnegie',      color: 'bg-indigo-100'  },
            { title: 'Das Geschäft des 21. Jahrhunderts', author: 'Robert Kiyosaki',   color: 'bg-purple-100'  },
            { title: 'Los!',                 author: 'Michael Hutchison',   color: 'bg-sky-100'     },
            { title: 'Network Marketing von Grund auf', author: 'Borja Chenoll',       color: 'bg-amber-100'   },
            { title: 'Go Pro',               author: 'Eric Worre',          color: 'bg-slate-200'   },
          ].map((book, i) => (
            <div
              key={i}
              className={`${book.color} p-4 rounded-xl flex flex-col justify-center text-center aspect-[3/4] shadow-sm hover:shadow-md transition-all cursor-pointer`}
            >
              <BookOpen className="mx-auto mb-3 opacity-50" size={32} />
              <div className="font-bold text-sm text-slate-800 mb-1 leading-tight">{book.title}</div>
              <div className="text-xs text-slate-600 font-medium">{book.author}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-800">

      {/* Seitenleiste */}
      <div className="w-full md:w-64 bg-white border-r border-slate-200 flex-shrink-0 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
            RADICAL<span className="text-slate-800 text-sm block font-bold tracking-widest mt-1">90 TAGE</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {[
            { id: 'dashboard', icon: Target,     label: 'Mein Plan'          },
            { id: 'checklist', icon: CheckSquare, label: 'Start'             },
            { id: 'contacts',  icon: Users,       label: 'Kontakte'          },
            { id: 'daily',     icon: TrendingUp,  label: '90-Tage-Tagebuch' },
            { id: 'events',    icon: Calendar,    label: 'Veranstaltungen'   },
            { id: 'resources', icon: BookOpen,    label: 'Ressourcen'        },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-blue-600' : 'text-slate-400'} />
                {tab.label}
                {isActive && <ChevronRight size={16} className="ml-auto opacity-50" />}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="text-xs text-slate-400 font-medium text-center">
            Entworfen für massive Ergebnisse.
          </div>
        </div>
      </div>

      {/* Hauptinhalt */}
      <div className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'checklist' && renderChecklist()}
          {activeTab === 'contacts'  && renderContacts()}
          {activeTab === 'daily'     && renderDailyLog()}
          {activeTab === 'events'    && renderEvents()}
          {activeTab === 'resources' && renderResources()}
        </div>
      </div>

    </div>
  );
}
