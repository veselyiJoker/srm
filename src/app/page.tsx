import { Home } from '@containers/home';
import { About } from '@containers/about';
import { EmployeeReviews } from '@containers/employee-reviews';
import { Advantages } from '@containers/advantages';
import { Services } from '@containers/services';
import { Products } from '@containers/products';
import { Certificates } from '@containers/certificates';
import { Contacts } from '@containers/contacts';
import { cn } from '@lib/utils';


export default function HomePage() {
  return (
    <main className={cn('page')}>
      <Home
        breadcrumbs={[
          {
            title: 'Главная',
            link: '/',
          },
          {
            title: 'О компании',
            link: '#',
          }
        ]}
        title={
          <>
            Автоматизация <br/> эксплуатации флота
          </>
        }
        content='
          Ведущая ИТ-компания, специализирующаяся на разработке и внедрении инновационных
          решений для автоматизации морского транспорта и управления флотом'
        button={{
          title: 'Обсудить проект',
          link: '/development',
        }}
        isStatstics={ true }
        isCarousel={ true }
      />
      <About />
      <Products />
      <Services />
      <EmployeeReviews />
      <Advantages />
      <Certificates />
      <Contacts />
    </main>
  );
}
