const formatDate=(dataString:any)=>{
 const months = [
  "January",  "February",  "March",  "April",  "May",  "June",
  "July",  "August",  "September",  "October",  "November",  "December"
];
const date= new Date(dataString);
const day= date.getUTCDate();
const month=months[date.getUTCMonth()];
const year = date.getUTCFullYear();

return `${day} ${month} ${year}`
}
const formatDateWithTime = (dateString: any) => {
  const date = new Date(dateString);

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  const day = days[date.getUTCDay()];
  const dateNumber = date.getUTCDate();
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();

  let hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;

  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${day}, ${dateNumber} ${month} ${year} at ${hours}:${formattedMinutes} ${ampm}`;
};


const pad = (n: number) => String(n).padStart(2, "0");

const toLocalDateTime = (value: Date | string) => {
  if (typeof value === "string") return value; // picker ne already "YYYY-MM-DD HH:mm:ss" diya hai

  return (
    `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())} ` +
    `${pad(value.getHours())}:${pad(value.getMinutes())}:${pad(value.getSeconds())}`
  );
};

const formatTime12Hour = (date: Date | string | undefined | null) => {

    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
};


export {formatDate, formatDateWithTime, toLocalDateTime, formatTime12Hour}