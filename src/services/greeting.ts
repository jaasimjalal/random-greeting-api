const greetings = [
  'Hello, World!',
  'Hi there!',
  'Greetings!',
  'Welcome!',
  'Good day to you!',
  'Hey there!',
  'Nice to meet you!',
  'Salutations!',
  'Howdy!',
  'What's up!',
];

export class GreetingService {
  private readonly greetings: string[] = greetings;

  getRandomGreeting(): string {
    const randomIndex = Math.floor(Math.random() * this.greetings.length);
    return this.greetings[randomIndex];
  }

  getAllGreetings(): string[] {
    return [...this.greetings];
  }

  addGreeting(greeting: string): boolean {
    if (!greeting || typeof greeting !== 'string') {
      return false;
    }

    const trimmed = greeting.trim();
    if (trimmed.length === 0 || trimmed.length > 100) {
      return false;
    }

    // Avoid duplicates
    if (this.greetings.includes(trimmed)) {
      return false;
    }

    this.greetings.push(trimmed);
    return true;
  }
}

export const greetingService = new GreetingService();
