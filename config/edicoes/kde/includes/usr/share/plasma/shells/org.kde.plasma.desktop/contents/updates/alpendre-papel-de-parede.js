// Alpendre OS: papel de parede padrão "Portal no Inferno", o mesmo dos temas Alpendre no Debian (roda uma vez por usuário, no primeiro login,
// inclusive na sessão ao vivo). Depois cada um troca à vontade nas Configurações.
var todas = desktops();
for (var i = 0; i < todas.length; i++) {
    var d = todas[i];
    d.wallpaperPlugin = "org.kde.image";
    d.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    d.writeConfig("Image", "file:///usr/share/wallpapers/AlpendrePortalinferno/");
}
