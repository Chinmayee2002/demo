import api from "../lib/api";

export const reportService = {
  async getMasterReport(params = {}) {
    const defaults = { limit: 10, page: 0 };
    const merged = { ...defaults, ...params };
    return api.get("/report", { params: merged });
  },
};

export const locationService = {
  async getLocations(params = {}) {
    const defaults = {
      "filter[0]": "module_id||$eq||5",
      "filter[1]": "status||$eq||1",
    };
    return api.get("/generic-masters", { params: { ...defaults, ...params } });
  },
};
export const purposeService = {
  async getPurposes(params = {}) {
    const defaults = {
      "filter[0]": "module_id||$eq||4",
      "filter[1]": "status||$eq||1",
    };
    return api.get("/generic-masters", { params: { ...defaults, ...params } });
  },
};
export const visitTypeService = {
  async getVisitTypes(params = {}) {
    const defaults = {
      "filter[0]": "module_id||$eq||3",
      "filter[1]": "status||$eq||1",
    };
    return api.get("/generic-masters", { params: { ...defaults, ...params } });
  },
};
