export class Story {
  constructor(
    public storyTitle: string,
    public choice1: string,
    public choice2: string,
    public nextStory1: number,
    public nextStory2: number,
  ) {}
}
