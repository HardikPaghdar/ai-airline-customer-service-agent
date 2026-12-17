export const config = {
  "title": "AI Airline Service Agent",
  "subtitle": "Disruption-aware travel support and rebooking",
  "domain": "Travel Operations",
  "accent": "#0369a1",
  "secondary": "#38bdf8",
  "entity": "request",
  "features": [
    "Flight status and itinerary lookup",
    "Disruption-aware alternative suggestions",
    "Seat-capacity checks before rebooking",
    "Explicit human confirmation and audit"
  ],
  "records": [
    {
      "id": "FL-5101",
      "customer": "Iris Chen",
      "subject": "NYC → LON · Flight AX218",
      "channel": "Chat",
      "priority": "High",
      "status": "new",
      "detail": "Original flight AX218 is cancelled. One passenger requests options.",
      "flight": "AX218",
      "flight_status": "Cancelled",
      "alternative": "AX224",
      "seats": 2
    },
    {
      "id": "FL-5102",
      "customer": "Ethan Brooks",
      "subject": "SFO → SEA · Flight AX602",
      "channel": "Phone",
      "priority": "Medium",
      "status": "new",
      "detail": "Original flight AX602 delayed 4 hours. Passenger requests alternative.",
      "flight": "AX602",
      "flight_status": "Delayed",
      "alternative": "AX606",
      "seats": 1
    },
    {
      "id": "FL-5103",
      "customer": "Fatima Noor",
      "subject": "DEL → DXB · Flight AX711",
      "channel": "Email",
      "priority": "Low",
      "status": "new",
      "detail": "Flight AX711 is on time. Passenger asks about baggage rules.",
      "flight": "AX711",
      "flight_status": "On Time",
      "alternative": null,
      "seats": 0
    }
  ],
  "steps": [
    "Receive passenger request",
    "Check simulated flight status",
    "Find safe available alternatives",
    "Request explicit authorization",
    "Rebook or escalate + audit"
  ],
  "outcome": "Invented flight numbers and simulated seats; no airline GDS or ticket issuance.",
  "metrics": [
    "Open service requests",
    "Disrupted itineraries",
    "Pending approvals",
    "Rebooked requests"
  ],
  "slug": "ai-airline-customer-service-agent",
  "actions": [
    {
      "key": "lookup",
      "label": "Check itinerary"
    },
    {
      "key": "offer",
      "label": "Offer alternatives"
    },
    {
      "key": "approve",
      "label": "Approve rebooking"
    },
    {
      "key": "escalate",
      "label": "Human escalation"
    }
  ]
};
function apply(record,action,{records}){
 const allowed={lookup:['new'],offer:['checked'],approve:['offered'],escalate:['new','checked','offered']};
 if(!allowed[action]?.includes(record.status))throw new Error(`Cannot ${action} a ${record.status} request`);
 if(action==='lookup'){record.status='checked';record.note=`Simulated flight ${record.flight}: ${record.flight_status}.`}
 if(action==='offer'){
  if(record.flight_status==='On Time'||!record.alternative)throw new Error('No disruption requiring an alternative itinerary');
  const used=records.filter(r=>r.id!==record.id&&r.alternative===record.alternative&&r.status==='rebooked').length;
  if(used>=record.seats)throw new Error('No available seats on the alternative flight');
  record.status='offered';record.note=`Alternative ${record.alternative} offered for review; no ticket issued.`;
 }
 if(action==='approve'){record.status='rebooked';record.note=`Operator approved simulated change to ${record.alternative}. No real ticket issued.`;}
 if(action==='escalate'){record.status='escalated';record.note='Routed to human airline support with itinerary context.';}
 return record.note;
}
config.apply=apply;
