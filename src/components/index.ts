import UpcomingEvents from "./home/upcoming-events";
import DealsChart from "./home/deals-chart";
import { AccordionHeaderSkeleton } from "./skeleton/accordion-header-skeleton";
// import kanbanColumnSkeleton from "./skeleton/kanban";
import UpcomingEventsSkeletone from "./skeleton/upcoming-events";
import { ProjectCardSkeleton } from "./skeleton/project-card";
import DashboardTotalCountCard from "./home/total-count-card";
import LatestActivities from "./home/latest-activities";


export { UpcomingEvents, DealsChart , 
  UpcomingEventsSkeletone ,
  ProjectCardSkeleton,
  DashboardTotalCountCard,
  AccordionHeaderSkeleton,
  // kanbanColumnSkeleton,
  LatestActivities
};

export * from "./tasks/forms/description-form";
export * from "./tasks/forms/description-header";
export * from "./tasks/forms/duedate-form";
export * from "./tasks/forms/duedate-header";
export * from "./tasks/forms/stage-form";
export * from "./tasks/forms/title-form";
export * from "./tasks/forms/users-form";
export * from "./tasks/forms/users-header";