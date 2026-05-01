class Api::ContentsController < ActionController::API
  before_action :set_content, only: %i[show update destroy]

  # GET /api/contents
  def index
    @contents = Content.all
    render json: @contents
  end

  # GET /api/contents/1
  def show
    render json: @content
  end

  # POST /api/contents
  def create
    @content = Content.new(content_params)

    if @content.save
      render json: @content, status: :created
    else
      render json: @content.errors, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /api/contents/1
  def update
    if @content.update(content_params)
      render json: @content
    else
      render json: @content.errors, status: :unprocessable_entity
    end
  end

  # DELETE /api/contents/1
  def destroy
    @content.destroy
    head :no_content # 삭제 후에는 본문 없이 상태 코드만 반환
  end

  private

  def set_content
    @content = Content.find(params[:id])
  end

  def content_params
    params.require(:content).permit(:title, :description)
  end
end