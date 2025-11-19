// In-memory user store for mock authentication
// We use 'let' to allow modification for the demo.
// In a real serverless environment, this would need to be a database.
export let users: Record<string, string> = {
    "user@example.com": "password123"
};

export const calls = [
  {
    id: "1",
    caller: { name: "Jan de Vries", number: "+31 6 12345678" },
    callType: "Service Call",
    status: "Completed",
    duration: "04:32",
    timestamp: "2024-05-21 14:30",
  },
  {
    id: "2",
    caller: { name: "Annelies Bakker", number: "+31 6 87654321" },
    callType: "Lifestyle Coaching",
    status: "In Progress",
    duration: "12:15",
    timestamp: "2024-05-21 14:25",
  },
  {
    id: "3",
    caller: { name: "Pieter Jansen", number: "+31 6 11223344" },
    callType: "Service Call",
    status: "Failed",
    duration: "00:12",
    timestamp: "2024-05-21 14:20",
  },
  {
    id: "4",
    caller: { name: "Marieke de Groot", number: "+31 6 55667788" },
    callType: "Onboarding",
    status: "Completed",
    duration: "08:55",
    timestamp: "2024-05-21 14:15",
  },
];

export const transcripts = [
  {
    id: "1",
    caller: { name: "Jan de Vries" },
    callType: "Service Call",
    duration: "04:32",
    timestamp: "2024-05-21 14:30",
    summary: "User called to inquire about a recent order status. The AI provided the tracking number and confirmed the delivery date.",
    log: [
        { sender: 'user', text: "Hallo, ik bel over mijn bestelling." },
        { sender: 'ai', text: "Goedendag! Ik kan u helpen. Wat is uw bestelnummer?" },
        { sender: 'user', text: "Dat is #12345." },
        { sender: 'ai', text: "Bedankt. Ik zie dat uw bestelling is verzonden en morgen wordt bezorgd. Het trackingnummer is 3SABCD123." },
        { sender: 'user', text: "Perfect, dank u wel!" },
    ],
  },
  {
    id: "2",
    caller: { name: "Annelies Bakker" },
    callType: "Lifestyle Coaching",
    duration: "12:15",
    timestamp: "2024-05-21 14:25",
    summary: "User discussed their weekly goals for fitness and nutrition. The AI provided encouragement and suggested a new recipe.",
    log: [
        { sender: 'user', text: "Ik voel me een beetje ongemotiveerd deze week." },
        { sender: 'ai', text: "Dat is begrijpelijk, Annelies. Laten we uw doelen voor deze week eens doornemen. Wat was uw plan?" },
        // ... more log items
    ],
  },
];

export let flows = [
    {
        id: "1",
        name: "Welcome & Onboarding",
        description: "Greets new users and guides them through the setup process.",
        triggers: 2,
        steps: 8,
        lastUpdated: "2024-05-20"
    },
    {
        id: "2",
        name: "Customer Support - Tier 1",
        description: "Handles common customer questions about orders, shipping, and returns.",
        triggers: 5,
        steps: 12,
        lastUpdated: "2024-05-18"
    },
    {
        id: "3",
        name: "Appointment Booking",
        description: "Schedules, reschedules, and cancels appointments for services.",
        triggers: 3,
        steps: 10,
        lastUpdated: "2024-05-21"
    }
];

export type Activity = {
    id: string;
    user: { name: string; email: string };
    action: string;
    details: string;
    timestamp: string;
}

export let recentActivities: Activity[] = [
    {
        id: "1",
        user: { name: "Jan de Vries", email: "jan@example.com" },
        action: "Used Assistant",
        details: "Asked for lifestyle coaching.",
        timestamp: "2 mins ago"
    },
    {
        id: "2",
        user: { name: "Annelies Bakker", email: "annelies@example.com" },
        action: "Updated Flow",
        details: "Modified 'Customer Support - Tier 1' flow.",
        timestamp: "15 mins ago"
    },
     {
        id: "3",
        user: { name: "Pieter Jansen", email: "pieter@example.com" },
        action: "Logged In",
        details: "User signed in to the dashboard.",
        timestamp: "1 hour ago"
    }
];
