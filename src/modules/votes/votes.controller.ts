import { Request, Response } from "express";
import { VotesService } from "./votes.service";

const voteService = new VotesService();
export class VoteController {
  async castVote(req: Request, res: Response) {
    try {
      const { userId, optionId } = req.body;
      const vote = await voteService.castVote(userId, optionId);
      res.status(201).json({
        message: "Vote Created Successfully",
        data: vote,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Vote Created Error",
        data: err,
      });
    }
  }
  async getPollResult(req: Request, res: Response) {
    try {
      const vote = await voteService.getPollResult(Number(req.params.pollId));
      res.status(201).json({
        message: "Get Poll Result Successfully",
        data: vote,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "poll result Error",
        data: err,
      });
    }
  }
  async getPollWinner(req: Request, res: Response) {
    try {
      const vote = await voteService.getPollWinner(Number(req.params.pollId));
      res.status(201).json({
        message: "Get Poll Winner Successfully",
        data: vote,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "poll Winner Error",
        data: err,
      });
    }
  }
}
