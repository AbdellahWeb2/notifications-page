 
 const unreadNotifications = document.querySelectorAll(".notification-item-unread");

 const markaAllRead = document.querySelector(".mark-all-read");

const notificationsCount = document.querySelector(".notifications-count");


markaAllRead.addEventListener("click", function () {
    unreadNotifications.forEach(function (notification) {
        notification.querySelector(".unread-dot").remove();
    });

    notificationsCount.textContent = "0";
    
    
});


