import { Request, Response } from "express";
import { PollService } from "./polls.service";

const pollService = new PollService();
export class PollController {
  async createPoll(req: Request, res: Response) {
    const poll = await pollService.createPoll(req.body);
    res.send({
      message: "Success",
      data: poll,
    });
  }

  async getPolls(req: Request, res: Response) {
    try {
      const poll = await pollService.getPolls();
      res.status(200).json({
        message: "Polls Retrieved Successfully",
        data: poll,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Erro",
        err,
      });
    }
  }
}
