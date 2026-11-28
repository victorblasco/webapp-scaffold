Rails.application.routes.draw do
  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api, defaults: { format: :json } do
    namespace :auth do
      post :signup, :login, :logout
      put :password, action: :change_password
    end

    resource :locale, only: [:update], controller: 'locale'

    namespace :admin do
      resources :users, only: [:index] do
        member { post :verify }
      end
    end
  end
end
