
type LikeNotification = {
    type:"like"
    fromUser:string
}
type SystemNotification={
    type:"system"
    message:string
    actionUrl?:string
}



function renderNotification(notification: LikeNotification | SystemNotification): string {
 
    if(notification.type === "like"){
        return `${notification.fromUser} liked your post.`

    }
    if(notification.actionUrl){
        return `${notification.type}: ${notification.message} (Tap to view)`
    }
    else{
        return `${notification.type}: ${notification.message}`
    }
 
}
console.log(renderNotification({ type: "like", fromUser: "Aisha" }));
console.log(renderNotification({ type: "like", fromUser: "Joita" }));
console.log(renderNotification({ type: "system", message: "Maintenance complete." }));
console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon.", actionUrl: "/billing" }));