export function handleGoalStatusColor(goalPercentage: number): string {

    if (goalPercentage === 0) return "#DCDFE4"
    if (goalPercentage > 0 && goalPercentage <= 25) return "var(--red)"
    if (goalPercentage > 25 && goalPercentage <= 50) return "var(--secondary)"
    if (goalPercentage > 50 && goalPercentage < 100) return "var(--dark-primary)"
    if (goalPercentage === 100) return "var(--primary)"

    return "#bf161f"
}