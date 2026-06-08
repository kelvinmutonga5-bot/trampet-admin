export const mockRestaurants = [
  { id: 1, name: "Mama's Kitchen", city: "Nairobi", area: "Westlands", category: "Kenyan", rating: 4.8, orders: 312, revenue: 487200, commission: 73080, status: "active", joinedAt: "Jan 2024", owner: "Grace Wambui", phone: "0712345678", email: "mamas@kitchen.ke" },
  { id: 2, name: "Burger Republic", city: "Nairobi", area: "Karen", category: "Burgers", rating: 4.6, orders: 198, revenue: 324500, commission: 48675, status: "active", joinedAt: "Mar 2024", owner: "Tom Kariuki", phone: "0723456789", email: "burger@republic.ke" },
  { id: 3, name: "Swahili Spice", city: "Mombasa", area: "Old Town", category: "Seafood", rating: 4.9, orders: 445, revenue: 612000, commission: 91800, status: "active", joinedAt: "Feb 2024", owner: "Fatuma Said", phone: "0734567890", email: "swahili@spice.ke" },
  { id: 4, name: "Pizza Palace", city: "Nairobi", area: "Kilimani", category: "Pizza", rating: 4.5, orders: 276, revenue: 398700, commission: 59805, status: "active", joinedAt: "Apr 2024", owner: "Marco Omondi", phone: "0745678901", email: "pizza@palace.ke" },
  { id: 5, name: "Spice Garden", city: "Kisumu", area: "Milimani", category: "Indian", rating: 4.7, orders: 189, revenue: 287400, commission: 43110, status: "active", joinedAt: "May 2024", owner: "Priya Sharma", phone: "0756789012", email: "spice@garden.ke" },
  { id: 6, name: "Green Bowl", city: "Nairobi", area: "Lavington", category: "Healthy", rating: 4.6, orders: 143, revenue: 198600, commission: 29790, status: "suspended", joinedAt: "Jun 2024", owner: "Aisha Mwangi", phone: "0767890123", email: "green@bowl.ke" },
  { id: 7, name: "Dragon Wok", city: "Nairobi", area: "Upperhill", category: "Chinese", rating: 4.3, orders: 98, revenue: 156800, commission: 23520, status: "pending", joinedAt: "Aug 2024", owner: "Chen Wei", phone: "0778901234", email: "dragon@wok.ke" },
  { id: 8, name: "Breakfast Club", city: "Mombasa", area: "Nyali", category: "Breakfast", rating: 4.4, orders: 167, revenue: 221300, commission: 33195, status: "active", joinedAt: "Jul 2024", owner: "Sarah Kamau", phone: "0789012345", email: "breakfast@club.ke" },
];

export const mockRiders = [
  { id: 1, name: "John Mwenda", phone: "0711111111", city: "Nairobi", status: "delivering", deliveries: 487, rating: 4.9, earnings: 58440, joinedAt: "Jan 2024", vehicle: "Motorbike", currentOrder: "TRP10041" },
  { id: 2, name: "Ali Hassan", phone: "0722222222", city: "Mombasa", status: "available", deliveries: 312, rating: 4.7, earnings: 37440, joinedAt: "Feb 2024", vehicle: "Motorbike", currentOrder: null },
  { id: 3, name: "Peter Otieno", phone: "0733333333", city: "Nairobi", status: "available", deliveries: 203, rating: 4.8, earnings: 24360, joinedAt: "Mar 2024", vehicle: "Bicycle", currentOrder: null },
  { id: 4, name: "Mercy Wanjiku", phone: "0744444444", city: "Kisumu", status: "offline", deliveries: 156, rating: 4.6, earnings: 18720, joinedAt: "Apr 2024", vehicle: "Motorbike", currentOrder: null },
  { id: 5, name: "David Kiprop", phone: "0755555555", city: "Nairobi", status: "delivering", deliveries: 398, rating: 4.9, earnings: 47760, joinedAt: "Jan 2024", vehicle: "Motorbike", currentOrder: "TRP10039" },
  { id: 6, name: "Amina Osman", phone: "0766666666", city: "Mombasa", status: "available", deliveries: 89, rating: 4.5, earnings: 10680, joinedAt: "Jun 2024", vehicle: "Motorbike", currentOrder: null },
];

export const mockOrders = [
  { id: "TRP10041", restaurant: "Mama's Kitchen", customer: "Grace Wambui", rider: "John Mwenda", city: "Nairobi", total: 1070, commission: 160, deliveryFee: 80, payment: "M-Pesa", status: "delivering", placedAt: "12:34" },
  { id: "TRP10040", restaurant: "Burger Republic", customer: "Samuel Kipchoge", rider: null, city: "Nairobi", total: 1010, commission: 151, deliveryFee: 80, payment: "Cash", status: "preparing", placedAt: "12:41" },
  { id: "TRP10039", restaurant: "Mama's Kitchen", customer: "Amina Hassan", rider: "David Kiprop", city: "Nairobi", total: 500, commission: 75, deliveryFee: 80, payment: "M-Pesa", status: "ready", placedAt: "12:18" },
  { id: "TRP10038", restaurant: "Swahili Spice", customer: "Brian Omondi", rider: "Ali Hassan", city: "Mombasa", total: 1540, commission: 231, deliveryFee: 90, payment: "M-Pesa", status: "delivered", placedAt: "11:55" },
  { id: "TRP10037", restaurant: "Pizza Palace", customer: "Mercy Njeri", rider: "Peter Otieno", city: "Nairobi", total: 720, commission: 108, deliveryFee: 100, payment: "Cash", status: "delivered", placedAt: "11:30" },
  { id: "TRP10036", restaurant: "Spice Garden", customer: "Peter Kamau", rider: null, city: "Kisumu", total: 930, commission: 139, deliveryFee: 80, payment: "M-Pesa", status: "cancelled", placedAt: "11:10" },
  { id: "TRP10035", restaurant: "Green Bowl", customer: "Jane Wanjiku", rider: "John Mwenda", city: "Nairobi", total: 680, commission: 102, deliveryFee: 100, payment: "M-Pesa", status: "delivered", placedAt: "10:48" },
  { id: "TRP10034", restaurant: "Breakfast Club", customer: "Kevin Mwangi", rider: "Amina Osman", city: "Mombasa", total: 450, commission: 67, deliveryFee: 90, payment: "Cash", status: "delivered", placedAt: "10:22" },
];

export const platformStats = {
  today: { revenue: 48200, commission: 7230, orders: 63, deliveries: 58, newRestaurants: 1, activeRiders: 4 },
  week: { revenue: 312400, commission: 46860, orders: 412, deliveries: 398, newRestaurants: 3, activeRiders: 6 },
  month: { revenue: 1248700, commission: 187305, orders: 1648, deliveries: 1594, newRestaurants: 8, activeRiders: 6 },
  revenueByCity: [
    { city: "Nairobi", revenue: 724000, orders: 956 },
    { city: "Mombasa", revenue: 341200, orders: 448 },
    { city: "Kisumu", revenue: 183500, orders: 244 },
  ],
  dailyRevenue: [
    { day: "Mon", revenue: 38200, orders: 51 },
    { day: "Tue", revenue: 44100, orders: 58 },
    { day: "Wed", revenue: 52300, orders: 69 },
    { day: "Thu", revenue: 41800, orders: 55 },
    { day: "Fri", revenue: 71200, orders: 94 },
    { day: "Sat", revenue: 89400, orders: 118 },
    { day: "Sun", revenue: 64100, orders: 85 },
  ],
};
