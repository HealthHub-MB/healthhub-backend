export function generateTimeSlots(start: string, end: string,interval: number=30): [string,string][]{
    const slots: [string, string][] = [];

   const [startHour, startMin] = start.split(':').map(Number);
   const [endHour, endMin] = end.split(':').map(Number);

   let startMinutes = startHour * 60 + startMin;
   let endMinutes = endHour * 60 + endMin;

   while(startMinutes + interval <= endMinutes){
    const slotStart = minutesToTime(startMinutes);
    const slotEnd = minutesToTime(startMinutes + interval);
    slots.push([slotStart, slotEnd]);
    startMinutes += interval;
   }

    return slots;
}

function minutesToTime(totalMinutes: number): string{
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}`
}