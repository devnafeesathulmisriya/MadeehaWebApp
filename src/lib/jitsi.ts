export const generateJitsiUrl = (roomName: string, userName: string) => {
    // Config params to disable deep linking and specific UI elements
    // Based on mobile implementation
    const config = {
        startWithAudioMuted: true,
        disableDeepLinking: true,
        startWithVideoMuted: false,
        prejoinPageEnabled: false,
    };

    // Interface config to hide ads/promos and watermarks
    const interfaceConfig = {
        SHOW_JITSI_WATERMARK: false,
        SHOW_WATERMARK_FOR_GUESTS: false,
        SHOW_PROMOTIONAL_CLOSE_PAGE: false,
        MOBILE_APP_PROMO: false,
        // Hide the internal hangup button so users use the app's header button
        // Note: Toolbar buttons control is better done via config.toolbarButtons
    };

    const configParams = [
        `config.startWithAudioMuted=${config.startWithAudioMuted}`,
        `config.startWithVideoMuted=${config.startWithVideoMuted}`,
        `config.prejoinPageEnabled=false`,
        `config.requireDisplayName=false`,
        `config.disableDeepLinking=true`,
        `interfaceConfig.SHOW_JITSI_WATERMARK=false`,
        `interfaceConfig.SHOW_WATERMARK_FOR_GUESTS=false`,
        `interfaceConfig.SHOW_PROMOTIONAL_CLOSE_PAGE=false`,
        `interfaceConfig.MOBILE_APP_PROMO=false`,
        `userInfo.displayName="${encodeURIComponent(userName)}"`, // Ensure encoding
    ];

    const configHash = `#${configParams.join('&')}`;
    const uri = `https://meet.ffmuc.net/${encodeURIComponent(roomName)}${configHash}`;

    return uri;
};
