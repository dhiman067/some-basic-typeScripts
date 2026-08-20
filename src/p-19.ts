type Action = {
    type: "upload" | "delete"
    sizeMB: number
}


function updateStorageUsage(currentUsageMB: number, action: Action): number {

    if (action.type === "upload") {
        return currentUsageMB + action.sizeMB
    }
    if (action.type === "delete") {
        if (currentUsageMB < action.sizeMB) {
            return 0
        }

    }
    return currentUsageMB - action.sizeMB

}
console.log(updateStorageUsage(2000,{ type: "upload", sizeMB: 500 }));
console.log(updateStorageUsage(2000,{ type: "delete", sizeMB: 800 }));
console.log(updateStorageUsage(500,{ type: "delete", sizeMB: 800 }));