module Api
  module Admin
    class BaseController < Api::AppController
      before_action :authenticate_admin
    end
  end
end
