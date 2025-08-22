import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface FeedbackCardProps {
  title: string;
  description?: string;
  items: string[];
  type: 'positive' | 'negative' | 'neutral';
}

export default function FeedbackCard({ title, description, items, type }: FeedbackCardProps) {
  const getIconByType = () => {
    switch (type) {
      case 'positive':
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-green-500"
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
            <path d="m9 12 2 2 4-4"></path>
          </svg>
        );
      case 'negative':
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-amber-500"
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
            <path d="M12 8v4"></path>
            <path d="M12 16h.01"></path>
          </svg>
        );
      case 'neutral':
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-blue-500"
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
            <path d="M8 12h8"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  const getCardClass = () => {
    switch (type) {
      case 'positive':
        return 'border-green-200 bg-green-50';
      case 'negative':
        return 'border-amber-200 bg-amber-50';
      case 'neutral':
        return 'border-blue-200 bg-blue-50';
      default:
        return '';
    }
  };

  return (
    <Card className={`${getCardClass()} transition-all hover:shadow-md`}>
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        {getIconByType()}
        <div>
          <CardTitle className="text-lg">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2 break-words">
              <span className="mt-1 text-sm">•</span>
              <span className="whitespace-pre-line break-words break-all">{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}