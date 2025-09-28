import { Poll, Option } from "@prisma/client";
import { prisma } from "../../config/db";

export class PollService {
  //   async createPoll(data: Poll & { options: Option }) {
  //     const { title, creatorId, options } = data;
  //     const optionsArray = Array.isArray(options) ? options : [];

  //     return await prisma.poll.create({
  //       data: {
  //         title,
  //         creatorId,
  //         options: {
  //           create: optionsArray.map((text) => ({ text })),
  //         },
  //       },
  //       include: { options: true },
  //     });
  //   }

  // with Transaction
  async createPoll(data: Poll & { options: Option }) {
    const { title, creatorId, options } = data;
    const optionsArray = Array.isArray(options) ? options : [];

    return await prisma.$transaction(async (tx) => {
      // create poll
      const poll = await tx.poll.create({ data: { title, creatorId } });

      //       create options
      await tx.option.createMany({
        data: optionsArray.map((text) => ({
          text,
          pollId: poll.id,
        })),
      });
      return await tx.poll.findUnique({
        where: { id: poll.id },
        include: { options: true },
      });
    });
  }

  async getPolls() {
    return await prisma.poll.findMany({
      include: { creator: true, options: true },
      orderBy: { createdAt: "desc" },
    });
  }
}
