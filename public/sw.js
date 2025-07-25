// Service Worker para notificações push
self.addEventListener("install", (event) => {
  console.log("Service Worker instalado")
  self.skipWaiting()
})

self.addEventListener("activate", (event) => {
  console.log("Service Worker ativado")
  event.waitUntil(self.clients.claim())
})

// Lidar com notificações push
self.addEventListener("push", (event) => {
  const options = {
    body: event.data ? event.data.text() : "Nova notificação do Wellvio!",
    icon: "/icon-192x192.png",
    badge: "/icon-192x192.png",
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: "explore",
        title: "Ver Planos",
        icon: "/icon-192x192.png",
      },
      {
        action: "close",
        title: "Fechar",
        icon: "/icon-192x192.png",
      },
    ],
  }

  event.waitUntil(self.registration.showNotification("Wellvio", options))
})

// Lidar com cliques nas notificações
self.addEventListener("notificationclick", (event) => {
  event.notification.close()

  if (event.action === "explore") {
    event.waitUntil(clients.openWindow("/dashboard"))
  } else if (event.action === "close") {
    // Apenas fecha a notificação
  } else {
    // Clique na notificação principal
    event.waitUntil(clients.openWindow("/dashboard"))
  }
})
