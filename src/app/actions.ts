"use server";

import { suggestAdminActions, SuggestAdminActionsInput } from "@/ai/flows/suggest-admin-actions";
import { circles } from "@/lib/placeholder-data";

export async function getAiSuggestions(circleId: string) {
    const circle = circles.find(c => c.id === circleId);

    if (!circle) {
        throw new Error("Circle not found");
    }

    // In a real app, you would fetch real recent activity and settings.
    const input: SuggestAdminActionsInput = {
        circleId: circle.id,
        recentActivity: "Prayer completion rate has dropped by 15% in the last week. Message frequency is low, with only 2 messages sent in the last 7 days. Member 'Yusuf Khan' has a perfect prayer streak for 15 days.",
        currentSettings: `Privacy: ${circle.type}, Notifications: ${circle.settings.notifications_enabled ? 'enabled' : 'disabled'}, Max Members: ${circle.settings.max_members}.`,
    };

    try {
        const result = await suggestAdminActions(input);
        return result;
    } catch (error) {
        console.error("AI suggestion failed:", error);
        return { error: "Failed to get AI suggestions. Please try again later." };
    }
}
