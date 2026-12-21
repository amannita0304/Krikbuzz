
import express from "express";
import Match from "../models/Match.js";

const router = express.Router();

// GET all matches
router.get("/", async (req, res) => {
    try {
        const matches = await Match.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: matches.length,
            matches
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch matches"
        });
    }
});

// GET match by ID
router.get("/:id", async (req, res) => {
    try {
        const match = await Match.findOne({
            matchId: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                success: false,
                message: "Match not found"
            });
        }

        res.status(200).json({
            success: true,
            match
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch match"
        });
    }
});

export default router;
