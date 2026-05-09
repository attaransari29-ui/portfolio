export const trackEvent = (eventName, data = {}) => {
  const existing = JSON.parse(localStorage.getItem("analytics") || "[]");

  existing.push({
    event: eventName,
    data,
    time: new Date().toISOString(),
  });

  localStorage.setItem("analytics", JSON.stringify(existing));

  // optional console
  console.log("Event tracked:", eventName, data);
};