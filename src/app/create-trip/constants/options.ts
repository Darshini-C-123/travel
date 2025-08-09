export const SelectTravelsList = [
  {
    id: 1,
    title: "Just Me",
    desc: "A sole traveles in exploration",
    icon: "+",
    people: "1",
  },
  {
    id: 2,
    title: "A Couple",
    desc: "Two traveles in tandem",
    icon: "+",
    people: "2 People",
  },
  {
    id: 3,
    title: "Family",
    desc: "A group of fun loving adv",
    icon: "+",
    people: "3 to 5 people",
  },
  {
    id: 4,
    title: "Friends",
    desc: "A sole traveles in exploration",
    icon: "+",
    people: "5 to 10 peole ",
  },
];

export const SelectBudgetList = [
  {
    id: 1,
    title: "Cheap",
    desc: "Stay consious on costs",
    icon: "+",
  },
  {
    id: 2,
    title: "Moderate",
    desc: "Keep cost on the average side",
    icon: "+",
  },
  {
    id: 3,
    title: "Luxury",
    desc: "Don't worry about the cost",
    icon: "+",
  },
];

export const generateAiPrompt = `Generate Travel Plan for Location: {location}, from start date {startDate} to end date {endDate} for {traveler} with a {budget} budget, give me a hotels option list with Hotel Name, Hotel address, Price, hotel image url, geo coordinates, rating, description and suggest itinerary with placename, Place Details, Place Image URL, Geo Coordinates, ticket Pricing, rating, Time, Time to travel each of the location for {numberOfDays} days with each day plan with best time to visit in JSON format`;
