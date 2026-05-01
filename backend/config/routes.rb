Rails.application.routes.draw do
  namespace :api do
    get 'hello', to: 'hello#index'
    resources :contents
  end

  get "up" => "rails/health#show", as: :rails_health_check
end