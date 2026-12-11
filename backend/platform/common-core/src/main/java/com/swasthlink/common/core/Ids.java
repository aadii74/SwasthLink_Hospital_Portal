package com.swasthlink.common.core;

import java.util.Locale;
import java.util.UUID;

public final class Ids {

    private Ids() {
    }

    /**
     * Generates a human-friendly, collision-resistant identifier such as
     * {@code PAT-3F9A1C20B1}.
     */
    public static String prefixed(String prefix) {
        String random = UUID.randomUUID()
                .toString()
                .replace("-", "")
                .substring(0, 10)
                .toUpperCase(Locale.ROOT);

        return prefix + "-" + random;
    }
}
