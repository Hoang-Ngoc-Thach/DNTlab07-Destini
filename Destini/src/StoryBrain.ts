import { Story } from './Story';

export class StoryBrain {
  private storyNumber = 0;

  private storyData: Story[] = [
    new Story(
      'Bạn đang lái xe trên một con đường vắng. Bạn nhìn thấy một người đang đứng bên đường.',
      'Dừng xe và hỏi chuyện.',
      'Tiếp tục lái xe.',
      1,
      2,
    ),
    new Story(
      'Người đó nói rằng xe của họ bị hỏng.',
      'Cho họ đi nhờ.',
      'Gọi cứu hộ.',
      3,
      4,
    ),
    new Story(
      'Bạn tiếp tục lái xe và không quan tâm đến người đó.',
      'Bắt đầu lại',
      '',
      0,
      0,
    ),
    new Story(
      'Bạn cho người đó đi nhờ và hai người cùng đi đến thành phố.',
      'Bắt đầu lại',
      '',
      0,
      0,
    ),
    new Story(
      'Bạn gọi cứu hộ và tiếp tục chuyến đi một mình.',
      'Bắt đầu lại',
      '',
      0,
      0,
    ),
  ];

  getStoryTitle() {
    return this.storyData[this.storyNumber].storyTitle;
  }

  getChoice1() {
    return this.storyData[this.storyNumber].choice1;
  }

  getChoice2() {
    return this.storyData[this.storyNumber].choice2;
  }

  nextStory(choiceNumber: number) {
    this.storyNumber =
      choiceNumber === 1
        ? this.storyData[this.storyNumber].nextStory1
        : this.storyData[this.storyNumber].nextStory2;
  }

  buttonShouldBeVisible() {
    return this.storyData[this.storyNumber].choice2 !== '';
  }
}
