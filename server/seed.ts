import { db } from "./db";
import { residents, alerts, messages } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  const residentData = [
    {
      name: "Margaret Chen",
      age: 78,
      room: "101A",
      status: "Stable",
      riskLevel: "Low",
      lastEvent: "Just now",
      primaryContact: "David Chen - Son",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
      conditions: ["Hypertension", "Arthritis"],
    },
    {
      name: "Robert Williams",
      age: 82,
      room: "102B",
      status: "Attention",
      riskLevel: "Medium",
      lastEvent: "2 min ago",
      primaryContact: "Sarah Williams - Daughter",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      conditions: ["Diabetes", "Heart Disease"],
    },
    {
      name: "Eleanor Martinez",
      age: 75,
      room: "103C",
      status: "Stable",
      riskLevel: "Low",
      lastEvent: "5 min ago",
      primaryContact: "Carlos Martinez - Son",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
      conditions: ["COPD"],
    },
    {
      name: "James Thompson",
      age: 85,
      room: "104A",
      status: "Critical",
      riskLevel: "High",
      lastEvent: "8 min ago",
      primaryContact: "Lisa Thompson - Daughter",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      conditions: ["Alzheimer's", "Fall Risk"],
    },
  ];

  const insertedResidents = await db.insert(residents).values(residentData).returning();
  console.log(`✅ Inserted ${insertedResidents.length} residents`);

  const alertData = [
    {
      type: "Fall Risk",
      message: "Margaret Chen - Irregular movement pattern detected",
      timestamp: new Date().toLocaleTimeString(),
      residentId: insertedResidents[0].id,
    },
    {
      type: "Health",
      message: "Robert Williams - Blood pressure elevated",
      timestamp: new Date(Date.now() - 120000).toLocaleTimeString(),
      residentId: insertedResidents[1].id,
    },
    {
      type: "Activity",
      message: "Eleanor Martinez - No activity for 3 hours",
      timestamp: new Date(Date.now() - 300000).toLocaleTimeString(),
      residentId: insertedResidents[2].id,
    },
    {
      type: "Emergency",
      message: "James Thompson - Fall detected in room 104A",
      timestamp: new Date(Date.now() - 480000).toLocaleTimeString(),
      residentId: insertedResidents[3].id,
    },
  ];

  const insertedAlerts = await db.insert(alerts).values(alertData).returning();
  console.log(`✅ Inserted ${insertedAlerts.length} alerts`);

  const messageData = [
    {
      sender: "David Chen",
      role: "Family",
      text: "Hi Dr. Patel, how is mom doing today? I noticed she seemed a bit tired during our video call yesterday.",
      timestamp: "10:30 AM",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      residentId: insertedResidents[0].id,
    },
    {
      sender: "Dr. Patel",
      role: "Caregiver",
      text: "Good morning David. Margaret is doing well overall. She participated in morning activities and had a good breakfast. I'll monitor her energy levels today.",
      timestamp: "10:45 AM",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100",
      residentId: insertedResidents[0].id,
    },
    {
      sender: "Sarah Williams",
      role: "Family",
      text: "Hello! I saw the alert about dad's blood pressure. Should I be concerned? Is he taking his medication regularly?",
      timestamp: "9:15 AM",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      residentId: insertedResidents[1].id,
    },
    {
      sender: "Nurse Johnson",
      role: "Caregiver",
      text: "Hi Sarah, thanks for reaching out. Robert's vitals are stable now. We've administered his medication and he's resting comfortably. We'll continue monitoring.",
      timestamp: "9:30 AM",
      avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100",
      residentId: insertedResidents[1].id,
    },
  ];

  const insertedMessages = await db.insert(messages).values(messageData).returning();
  console.log(`✅ Inserted ${insertedMessages.length} messages`);

  console.log("🎉 Database seeded successfully!");
}

seed()
  .catch((error) => {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
