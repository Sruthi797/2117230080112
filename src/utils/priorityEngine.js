// Stage 1: Priority Sorting Logic
const WEIGHTS = { "Result": 3, "Placement": 2, "Event": 1 };

export const getPrioritizedData = (notifications) => {
    return notifications.sort((a, b) => {
        // Sort by Weight (Result > Placement > Event)
        if (WEIGHTS[b.Type] !== WEIGHTS[a.Type]) {
            return WEIGHTS[b.Type] - WEIGHTS[a.Type];
        }
        // Tie-breaker: Newest Timestamp first
        return new Date(b.Timestamp) - new Date(a.Timestamp);
    });
};