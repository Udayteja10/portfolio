import { NextResponse } from "next/server";

const featureWork = [
    {
        title: "SubTrack AI",
        subtitle: "Enterprise SaaS Intelligence Platform",
        roles: ["Java 21", "Spring Boot", "React", "MySQL", "Docker"],
        description: "Multi-tenant SaaS platform for managing subscriptions, vendors, budgets, contracts, analytics dashboards, JWT authentication, RBAC, and Docker deployment.",
        githubUrl: "https://github.com/Udayteja10/saas-intelligence-platform.git",
        image: "/images/feature-work/feature-img-1.png"
    },
    {
        title: "ClubIQ Bayern",
        subtitle: "Football Club Intelligence Platform",
        roles: ["Java 21", "Spring Boot", "React", "Sportmonks API", "MySQL", "Docker"],
        description: "Football club intelligence platform for player scouting, transfer analysis, squad planning, real-time player synchronization, Sportmonks API integration, and secure JWT authentication.",
        githubUrl: "https://github.com/Udayteja10/bayern-scouting-platform.git",
        image: "/images/feature-work/feature-img-2.png"
    },
    {
        title: "CampusNexus",
        subtitle: "Full-Stack Campus Management Platform",
        roles: ["Java 21", "Spring Boot", "Next.js", "TypeScript", "MySQL", "WebSocket"],
        description: "Full-stack campus platform uniting academic resources, study groups, clubs, events, marketplace, lost & found, career placements, real-time chat, JWT authentication, and admin moderation.",
        githubUrl: "https://github.com/Udayteja10/CampusNexus.git",
        image: "/images/feature-work/feature-img-3.png"
    }
]

export const GET = async () => {
    return NextResponse.json({
        featureWork
    });
};