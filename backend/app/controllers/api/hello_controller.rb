module Api
  class HelloController < ApplicationController
    def index
      render json: { message: "✅ Hello, Rails server!" }
    end
  end
end