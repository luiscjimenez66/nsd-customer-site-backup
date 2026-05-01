import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AdvanceFilter } from '../interface/filter.interfaces';

@Injectable({
  providedIn: 'root',
})
export class FilterBoxService {
  
  public isOpenLeftFilter: boolean = false;
  public isOpenFilter: boolean = false;
  public viewMap: boolean = false;

  private filterCriteriaSubject = new BehaviorSubject<AdvanceFilter | null>(null);
  filterCriteria$ = this.filterCriteriaSubject.asObservable();

  constructor() {}

  setFilterCriteria(criteria: AdvanceFilter | null) {
    this.filterCriteriaSubject.next(criteria);
  }
}