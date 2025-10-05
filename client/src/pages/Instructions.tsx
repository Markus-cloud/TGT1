import { Card } from "@/components/ui/card";
import { useTranslate } from "@/i18n";
import { BookOpen, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Instructions() {
  const { t } = useTranslate();

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <Link href="/">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-instructions-title">Инструкция</h1>
          <p className="text-sm text-muted-foreground">Как пользоваться TG Parser</p>
        </div>
      </div>

      <Card className="p-6 neumorphic-card border-[1.5px]">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-primary/20">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">Начало работы</h2>
        </div>
        <div className="space-y-4 text-sm text-muted-foreground">
          <div>
            <h3 className="font-semibold text-foreground mb-2">1. Парсинг каналов</h3>
            <p>Перейдите в раздел "Каналы" для поиска и парсинга Telegram каналов по различным критериям.</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-2">2. Парсинг чатов</h3>
            <p>В разделе "Чаты" вы можете найти и спарсить групповые чаты по вашим параметрам.</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-2">3. Анализ аудитории</h3>
            <p>Раздел "Аудитория" позволяет анализировать активных пользователей из спарсенных каналов и чатов.</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-2">4. Рассылка</h3>
            <p>Используйте раздел "Рассылка" для отправки сообщений собранной аудитории.</p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">5. Панель управления</h3>
            <p>На главной странице вы найдете статистику и графики производительности ваших рассылок.</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 neumorphic-card border-[1.5px]">
        <h2 className="text-xl font-semibold mb-4">Советы по использованию</h2>
        <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
          <li>Подпишитесь на наш Telegram канал для доступа ко всем функциям</li>
          <li>Используйте фильтры для более точного парсинга</li>
          <li>Регулярно проверяйте статистику для оптимизации рассылок</li>
          <li>Сохраняйте результаты парсинга для дальнейшего использования</li>
        </ul>
      </Card>
    </div>
  );
}
