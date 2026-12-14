package com.kachina.seeder;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

/**
 * Sinh anh SVG (logo, anh bia cong ty, avatar) duoi dang data URI.
 * Anh nam ngay trong DB nen luon hien thi, khong phu thuoc internet hay Cloudinary.
 */
final class SvgImages {

    private SvgImages() {
    }

    private static final String FONT = "Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif";

    static String logo(String monogram, String wordmark, String[] palette, int variant) {
        String accent = switch (variant % 6) {
            case 0 -> "<circle cx='128' cy='112' r='78' fill='none' stroke='#fff' stroke-opacity='.25' stroke-width='10'/>";
            case 1 -> "<circle cx='214' cy='42' r='66' fill='#fff' fill-opacity='.16'/>";
            case 2 -> "<path d='M0 190 L190 0 H256 V40 L40 256 H0 Z' fill='#fff' fill-opacity='.12'/>";
            case 3 -> "<path d='M256 136 V256 H136 Z' fill='#fff' fill-opacity='.18'/><path d='M0 0 H90 L0 90 Z' fill='#fff' fill-opacity='.12'/>";
            case 4 -> "<circle cx='40' cy='220' r='52' fill='#fff' fill-opacity='.12'/><circle cx='218' cy='38' r='34' fill='#fff' fill-opacity='.14'/>";
            default -> "<rect x='34' y='34' width='188' height='188' rx='40' fill='none' stroke='#fff' stroke-opacity='.22' stroke-width='6'/>";
        };
        int wordSize = wordmark.length() <= 6 ? 30 : wordmark.length() <= 8 ? 26 : 22;
        String svg = "<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'>"
                + "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>"
                + "<stop offset='0' stop-color='" + palette[0] + "'/><stop offset='1' stop-color='" + palette[1] + "'/>"
                + "</linearGradient></defs>"
                + "<rect width='256' height='256' rx='56' fill='url(#g)'/>"
                + accent
                + "<text x='128' y='112' dy='.35em' text-anchor='middle' font-family='" + FONT + "' font-size='92' font-weight='700' fill='#fff'>"
                + xml(monogram) + "</text>"
                + "<text x='128' y='204' text-anchor='middle' font-family='" + FONT + "' font-size='" + wordSize
                + "' font-weight='600' letter-spacing='2' fill='#fff' fill-opacity='.92'>" + xml(wordmark.toUpperCase()) + "</text>"
                + "</svg>";
        return dataUri(svg);
    }

    static String cover(String[] palette, int variant) {
        String pattern = switch (variant % 3) {
            case 0 -> "<pattern id='p' width='36' height='36' patternUnits='userSpaceOnUse'><circle cx='3' cy='3' r='2.2' fill='#fff' fill-opacity='.18'/></pattern>";
            case 1 -> "<pattern id='p' width='48' height='48' patternUnits='userSpaceOnUse'><path d='M48 0H0V48' fill='none' stroke='#fff' stroke-opacity='.10' stroke-width='1.5'/></pattern>";
            default -> "<pattern id='p' width='28' height='28' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><rect width='12' height='28' fill='#fff' fill-opacity='.06'/></pattern>";
        };
        String shapes = switch ((variant / 3) % 4) {
            case 0 -> "<path d='M0 300 C200 240 400 360 600 300 S1000 240 1200 300 V400 H0 Z' fill='#fff' fill-opacity='.12'/>"
                    + "<path d='M0 340 C250 290 450 390 700 340 S1050 300 1200 350 V400 H0 Z' fill='#fff' fill-opacity='.10'/>";
            case 1 -> "<circle cx='1040' cy='70' r='230' fill='#fff' fill-opacity='.10'/>"
                    + "<circle cx='160' cy='390' r='170' fill='#fff' fill-opacity='.08'/>"
                    + "<circle cx='700' cy='-40' r='120' fill='#fff' fill-opacity='.06'/>";
            case 2 -> "<path d='M680 0 L1200 0 L1200 400 L930 400 Z' fill='#fff' fill-opacity='.08'/>"
                    + "<path d='M820 0 L1200 0 L1200 250 Z' fill='#000' fill-opacity='.10'/>"
                    + "<path d='M0 400 L0 220 L260 400 Z' fill='#fff' fill-opacity='.07'/>";
            default -> "<circle cx='900' cy='200' r='150' fill='none' stroke='#fff' stroke-opacity='.16' stroke-width='28'/>"
                    + "<circle cx='900' cy='200' r='265' fill='none' stroke='#fff' stroke-opacity='.08' stroke-width='18'/>"
                    + "<circle cx='250' cy='120' r='70' fill='none' stroke='#fff' stroke-opacity='.10' stroke-width='12'/>";
        };
        String svg = "<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='400' viewBox='0 0 1200 400' preserveAspectRatio='xMidYMid slice'>"
                + "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>"
                + "<stop offset='0' stop-color='" + palette[0] + "'/><stop offset='1' stop-color='" + palette[1] + "'/>"
                + "</linearGradient>" + pattern + "</defs>"
                + "<rect width='1200' height='400' fill='url(#g)'/>"
                + "<rect width='1200' height='400' fill='url(#p)'/>"
                + shapes
                + "</svg>";
        return dataUri(svg);
    }

    static String avatar(String initials, String[] palette) {
        String svg = "<svg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'>"
                + "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>"
                + "<stop offset='0' stop-color='" + palette[0] + "'/><stop offset='1' stop-color='" + palette[1] + "'/>"
                + "</linearGradient></defs>"
                + "<circle cx='64' cy='64' r='64' fill='url(#g)'/>"
                + "<text x='64' y='64' dy='.35em' text-anchor='middle' font-family='" + FONT + "' font-size='50' font-weight='600' fill='#fff'>"
                + xml(initials) + "</text>"
                + "</svg>";
        return dataUri(svg);
    }

    private static String dataUri(String svg) {
        return "data:image/svg+xml;base64," + Base64.getEncoder().encodeToString(svg.getBytes(StandardCharsets.UTF_8));
    }

    private static String xml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("'", "&apos;");
    }
}
